'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DETAILS } from '@/config/details.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { moodState } from '@/lib/moodState';

const { wing, items, speed, flap, bedtime } = DETAILS.butterflies;
/** Outline of one wing pair [outwards, forwards], for a wing 1 long; the root is the origin. */
const OUTLINE = [[0, 0.12], [0.4, 0.62], [0.82, 0.86], [1, 0.72], [0.9, 0.34], [0.62, 0.04], [0.8, -0.2], [0.76, -0.52], [0.5, -0.7], [0.22, -0.5], [0, -0.12]];
const HEART = [0.45, 0.12];

/** A fan from the bright middle of the wing to its dark rim, lying flat toward +x. */
function buildWing() {
  const at = ([x, z], k = 1) => [(HEART[0] + (x - HEART[0]) * k) * wing, 0, -(HEART[1] + (z - HEART[1]) * k) * wing];
  const position = [];
  const color = [];
  const push = (p, shade) => { position.push(...p); color.push(shade, shade, shade); };
  OUTLINE.forEach((a, i) => {
    const b = OUTLINE[(i + 1) % OUTLINE.length];
    [[at(a, 0), 1], [at(a, 0.8), 0.9], [at(b, 0.8), 0.9]].forEach((v) => push(...v));
    [[at(a, 0.8), 0.06], [at(a), 0.04], [at(b), 0.04], [at(a, 0.8), 0.06], [at(b), 0.04], [at(b, 0.8), 0.06]].forEach((v) => push(...v));
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  geometry.computeVertexNormals();
  return geometry;
}

/** Wandering path of butterfly `i` at time `t`: slow loops with a flutter on top. */
function flightAt(out, { center, reach }, i, t) {
  const s = t * speed;
  return out.set(
    center[0] + reach[0] * Math.sin(s * 1.3 + i * 2.1) * Math.cos(s * 0.41 + i),
    center[1] + reach[1] * Math.sin(s * 1.9 + i * 1.3) + 0.045 * Math.sin(t * 5.2 + i * 4),
    center[2] + reach[2] * Math.cos(s * 1.1 + i * 3.7),
  );
}

const here = new THREE.Vector3();
const next = new THREE.Vector3();
const one = new THREE.Vector3();
const body = new THREE.Matrix4();
const beat = new THREE.Matrix4();
const q = new THREE.Quaternion();
const euler = new THREE.Euler();

/** A few butterflies over the courtyard pool (one draw call: two wings each). */
export function Butterflies() {
  const reduced = useReducedMotionRef();
  const ref = useRef(null);
  const r = useMemo(() => ({
    geometry: buildWing(),
    material: new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }),
  }), []);
  useEffect(() => () => Object.values(r).forEach((x) => x.dispose()), [r]);
  useEffect(() => {
    const color = new THREE.Color();
    items.forEach((b, i) => [0, 1].forEach((side) => ref.current.setColorAt(i * 2 + side, color.set(b.color))));
    ref.current.instanceColor.needsUpdate = true;
  }, [r]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    mesh.visible = moodState.glow < bedtime;
    if (!mesh.visible) return;
    const t = reduced.current ? 0 : clock.elapsedTime;
    items.forEach((b, i) => {
      flightAt(here, b, i, t);
      flightAt(next, b, i, t + 0.12);
      euler.set(0.25, Math.atan2(here.x - next.x, here.z - next.z), 0, 'YXZ');
      body.compose(here, q.setFromEuler(euler), one.setScalar(1));
      const angle = 0.15 + 1.15 * Math.abs(Math.sin(t * flap * 0.5 + i * 1.7));
      mesh.setMatrixAt(i * 2, beat.makeRotationZ(angle).premultiply(body));
      mesh.setMatrixAt(i * 2 + 1, beat.makeRotationZ(Math.PI - angle).premultiply(body));
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={ref} args={[r.geometry, r.material, items.length * 2]} frustumCulled={false} raycast={() => null} />;
}
