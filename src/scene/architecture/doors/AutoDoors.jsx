'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { DOORS_CONFIG } from '@/config/doors.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { playDoorGlide } from '@/lib/doorSound';
import { useGameStore } from '@/store/useGameStore';
import { createDoorStates, updateDoors } from './autoDoors';
import { buildDoorLayout } from './doorLayout';
import { disposeDoorMaterials, getDoorMaterials, setDoorGlassMode } from './doorMaterials';
import { DoorFrames } from './DoorFrames';
import { createDoorProbe } from './doorProbe';
import { buildLeaves, leafColliderPosition, leafPartCounts, writeLeafMatrices } from './leafMatrices';

const _dir = new THREE.Vector3();
const _pos = new THREE.Vector3();
const _ledClosed = new THREE.Color(DOORS_CONFIG.colors.ledClosed).multiplyScalar(2.2);
const _ledOpen = new THREE.Color(DOORS_CONFIG.colors.ledOpen).multiplyScalar(2.6);
const _led = new THREE.Color();

/** Proximity-triggered double sliding glass doors with kinematic leaf colliders. */
export function AutoDoors() {
  const layout = useMemo(() => buildDoorLayout(), []);
  const leaves = useMemo(() => buildLeaves(layout), [layout]);
  const states = useMemo(() => createDoorStates(layout), [layout]);
  const counts = useMemo(() => leafPartCounts(leaves), [leaves]);
  const probe = useMemo(() => createDoorProbe(), []);
  const mats = useMemo(() => getDoorMaterials(layout[0].leafW), [layout]);
  const geo = useMemo(() => ({
    box: new THREE.BoxGeometry(1, 1, 1),
    handle: new THREE.CylinderGeometry(DOORS_CONFIG.leaf.handleRadius, DOORS_CONFIG.leaf.handleRadius, DOORS_CONFIG.leaf.handleLength, 10),
    led: new THREE.SphereGeometry(DOORS_CONFIG.sensor.led, 10, 8),
  }), []);
  const metalRef = useRef(null);
  const glassRef = useRef(null);
  const bandRef = useRef(null);
  const handlesRef = useRef(null);
  const bracketsRef = useRef(null);
  const ledRef = useRef(null);
  const bodies = useRef([]);

  const writeAll = (time) => {
    writeLeafMatrices({ metal: metalRef.current, glass: glassRef.current, band: bandRef.current, handles: handlesRef.current, brackets: bracketsRef.current }, leaves, states);
    const led = ledRef.current;
    if (!led) return;
    layout.forEach((d, i) => {
      const pulse = states[i].open ? 0.75 + 0.25 * Math.sin(time * 6) : 1;
      _led.copy(states[i].open ? _ledOpen : _ledClosed).multiplyScalar(pulse);
      led.setColorAt(i, _led);
    });
    led.instanceColor.needsUpdate = true;
  };

  useLayoutEffect(() => {
    const led = ledRef.current;
    const m = new THREE.Matrix4();
    layout.forEach((d, i) => led.setMatrixAt(i, m.makeTranslation(...d.led).premultiply(d.matrix)));
    led.instanceMatrix.needsUpdate = true;
    led.computeBoundingSphere();
    writeAll(0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const { doorTransmission } = useQualityPreset();
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    setDoorGlassMode(mats.glass, doorTransmission);
    gl.transmissionResolutionScale = DOORS_CONFIG.frosted.resolutionScale; // eslint-disable-line react-hooks/immutability
  }, [mats, doorTransmission, gl]);

  useEffect(() => () => {
    Object.values(geo).forEach((g) => g.dispose());
    disposeDoorMaterials();
  }, [geo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    state.camera.getWorldDirection(_dir);
    const store = useGameStore.getState();
    const ahead = probe(state.camera.position, store, dt);
    const moving = updateDoors(states, layout, state.camera.position, _dir, ahead, dt, (_, open) => {
      if (store.soundOn) playDoorGlide(open);
    });
    const anyOpen = states.some((s) => s.open);
    if (!moving && !anyOpen) return;
    writeAll(state.clock.elapsedTime);
    if (!moving) return;
    leaves.forEach((leaf, i) => {
      bodies.current[i]?.setNextKinematicTranslation(leafColliderPosition(leaf, states[leaf.di].t, _pos));
    });
  });

  const { leaf } = DOORS_CONFIG;
  return (
    <group>
      <DoorFrames layout={layout} material={mats.metal} />
      <instancedMesh ref={metalRef} args={[geo.box, mats.metal, counts.metal]} castShadow />
      <instancedMesh ref={glassRef} args={[geo.box, mats.glass, counts.glass]} renderOrder={2} />
      <instancedMesh ref={bandRef} args={[geo.box, mats.band, counts.band]} renderOrder={2} />
      <instancedMesh ref={handlesRef} args={[geo.handle, mats.bronze, counts.handles]} />
      <instancedMesh ref={bracketsRef} args={[geo.box, mats.bronze, counts.brackets]} />
      <instancedMesh ref={ledRef} args={[geo.led, mats.led, layout.length]} />
      {leaves.map((lf, i) => {
        const p = leafColliderPosition(lf, 0, new THREE.Vector3());
        return (
          <RigidBody key={`${lf.door.id}-${lf.dir}`} ref={(b) => { bodies.current[i] = b; }} type="kinematicPosition" colliders={false} position={p.toArray()} rotation={[0, lf.door.rotY, 0]}>
            <CuboidCollider args={[lf.door.leafW / 2, lf.door.leafH / 2, leaf.thickness / 2 + 0.02]} />
          </RigidBody>
        );
      })}
    </group>
  );
}
