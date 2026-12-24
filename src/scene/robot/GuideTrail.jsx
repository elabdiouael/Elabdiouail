'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { guidePose } from '@/lib/robot/guidePose';
import { pointAt } from '@/lib/robot/planWalk';
import { floorHeightAt } from '@/lib/walkableArea';
import { starPoints } from '@/lib/zellige';

const T = ROBOT.guide.trail;
const COLORS = T.colors.map((c) => new THREE.Color(c));
const GONE = 0.001;
const m = new THREE.Matrix4();
const flat = new THREE.Quaternion();
const at = new THREE.Vector3();
const size = new THREE.Vector3();

/** One zellige star lying on the floor, `T.size` meters in radius. */
function starGeometry() {
  const shape = new THREE.Shape(starPoints().map(([x, y]) => new THREE.Vector2(x, y).multiplyScalar(T.size * 2)));
  return new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
}

/**
 * Little stars on the floor from the visitor toward the place Zelli leads to. They pop up
 * ahead, twinkle in the direction of the walk and vanish underfoot. One instanced draw.
 */
export function GuideTrail() {
  const reduced = useReducedMotionRef();
  const mesh = useRef(null);
  const geometry = useMemo(() => starGeometry(), []);
  /** Star shown in each slot: its number along the walk and how far it has grown. */
  const slots = useMemo(() => Array.from({ length: T.max }, () => ({ n: -1, run: 0, grown: 0, x: 0, y: 0, z: 0 })), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useLayoutEffect(() => {
    slots.forEach((_, i) => mesh.current.setColorAt(i, COLORS[0]));
    mesh.current.layers.set(ROBOT.layer);
  }, [slots]);

  useFrame(({ clock }, delta) => {
    const { way, s, run } = guidePose;
    const first = Math.ceil((s + T.every) / T.every);
    const last = way ? Math.min(first + T.max - 1, Math.floor(Math.min(s + T.reach, way.length) / T.every)) : -1;
    const grow = Math.min(1, delta / T.growSeconds);
    let shown = 0;
    slots.forEach((slot, i) => {
      // The one star of the window ahead whose turn it is to use this slot.
      const n = first + ((i - (first % T.max) + T.max) % T.max);
      const wanted = n <= last;
      const same = slot.n === n && slot.run === run;
      if (wanted && !same && slot.grown <= GONE) {
        const p = pointAt(way, n * T.every);
        Object.assign(slot, { n, run, grown: GONE, x: p.x, y: floorHeightAt(p.x, p.z) + T.lift, z: p.z });
        mesh.current.setColorAt(i, COLORS[n % COLORS.length]);
        mesh.current.instanceColor.needsUpdate = true;
      }
      slot.grown = wanted && slot.n === n && slot.run === run ? Math.min(1, slot.grown + grow) : Math.max(0, slot.grown - grow * 2);
      if (slot.grown > GONE) shown += 1;
      const pulse = reduced.current ? 1 : 1 + T.pulse * Math.sin(clock.elapsedTime * 5 - slot.n * 0.9);
      size.setScalar(Math.max(GONE, slot.grown * pulse));
      mesh.current.setMatrixAt(i, m.compose(at.set(slot.x, slot.y, slot.z), flat, size));
    });
    mesh.current.visible = shown > 0;
    if (shown) mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, T.max]} frustumCulled={false} raycast={() => null}>
      <meshBasicMaterial polygonOffset polygonOffsetFactor={-2} />
    </instancedMesh>
  );
}
