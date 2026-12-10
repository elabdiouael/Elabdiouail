'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { getDropShadowTexture } from '@/scene/lighting/lightTextures';
import { getFrameMaterial, getSteelMaterial } from '@/scene/materials/sharedMaterials';

const _q = new THREE.Quaternion();
const _e = new THREE.Euler();

/** Local-space part list for one plaque: frame box, 4 pins, drop shadow (group origin = standoff plane). */
function plaqueParts(t, s) {
  const fw = t.w + t.frame * 2;
  const fh = t.h + t.frame * 2;
  return {
    frames: [{ pos: [0, 0, t.depth / 2], size: [fw, fh, t.depth] }],
    pins: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => ({
      pos: [sx * (t.w / 2 - 0.06), sy * (t.h / 2 - 0.06), -t.standoff / 2], size: [1, t.standoff, 1], rotX: Math.PI / 2,
    })),
    shadows: [{ pos: [0, s.offsetY, -t.standoff + 0.002], size: [(fw + s.spread) * 1.25, (fh + s.spread) * 1.25, 1] }],
  };
}

/**
 * Every career plaque's dark anodized frame, pin-standoffs and baked drop shadow
 * as three instanced draws (instead of 6 meshes × 6 plaques).
 */
export function TimelineHardware() {
  const { timeline: t, dropShadow: s } = SCENE_CONFIG;
  const parts = useMemo(() => plaqueParts(t, s), [t, s]);
  const framesRef = useRef(null);
  const pinsRef = useRef(null);
  const shadowsRef = useRef(null);
  const res = useMemo(() => ({
    box: new THREE.BoxGeometry(1, 1, 1),
    pin: new THREE.CylinderGeometry(0.008, 0.008, 1, 8),
    plane: new THREE.PlaneGeometry(1, 1),
    shadow: new THREE.MeshBasicMaterial({ color: '#000000', map: getDropShadowTexture(s.textureSize), transparent: true, opacity: s.opacity, depthWrite: false }),
  }), [s]);
  useEffect(() => () => ['box', 'pin', 'plane', 'shadow'].forEach((k) => res[k].dispose()), [res]);

  useLayoutEffect(() => {
    const meshes = { frames: framesRef.current, pins: pinsRef.current, shadows: shadowsRef.current };
    const group = new THREE.Matrix4();
    const local = new THREE.Matrix4();
    const counters = { frames: 0, pins: 0, shadows: 0 };
    TIMELINE_EXHIBITS.forEach((e) => {
      group.compose(new THREE.Vector3(...e.position), _q.setFromEuler(_e.set(...e.rotation)), new THREE.Vector3(1, 1, 1));
      Object.entries(parts).forEach(([k, list]) =>
        list.forEach((p) => {
          local.compose(new THREE.Vector3(...p.pos), _q.setFromEuler(_e.set(p.rotX || 0, 0, 0)), new THREE.Vector3(...p.size));
          meshes[k].setMatrixAt(counters[k]++, local.premultiply(group));
        })
      );
    });
    Object.values(meshes).forEach((m) => {
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere();
    });
  }, [parts, framesRef, pinsRef, shadowsRef]);

  const n = TIMELINE_EXHIBITS.length;
  const steel = getSteelMaterial();
  return (
    <group>
      <instancedMesh ref={framesRef} args={[res.box, getFrameMaterial(), n]} castShadow />
      <instancedMesh ref={pinsRef} args={[res.pin, steel, n * 4]} />
      <instancedMesh ref={shadowsRef} args={[res.plane, res.shadow, n]} renderOrder={1} raycast={() => null} />
    </group>
  );
}
