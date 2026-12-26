'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CARPET } from '@/config/carpet.config';
import { ROBOT } from '@/config/robot.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { carpetPose, onCarpet } from '@/lib/carpet/carpetPose';
import { createStarDustMaterial } from './starDustMaterial';

const { dust: D, size: [, LENGTH] } = CARPET;
const LONG_AGO = -100;
const spot = [0, 0, 0];

function build() {
  const geometry = new THREE.BufferGeometry();
  const tints = D.colors.map((c) => new THREE.Color(c));
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(D.count * 3), 3));
  geometry.setAttribute('aBorn', new THREE.BufferAttribute(new Float32Array(D.count * 2).fill(LONG_AGO), 2));
  geometry.setAttribute('aTint', new THREE.BufferAttribute(new Float32Array(Array.from({ length: D.count }, (_, i) => tints[i % tints.length].toArray()).flat()), 3));
  return { geometry, material: createStarDustMaterial(D) };
}

/** The golden stars the carpet leaves behind it, one every few centimeters of flight. */
export function StarDust() {
  const reduced = useReducedMotionRef();
  const points = useRef(null);
  const trail = useRef({ next: 0, last: 0, until: 0 });
  const { geometry, material } = useMemo(() => build(), []);
  useEffect(() => () => [geometry, material].forEach((r) => r.dispose()), [geometry, material]);
  useLayoutEffect(() => points.current.layers.set(ROBOT.layer), []);

  useFrame(({ clock, gl, camera }) => {
    const now = clock.elapsedTime;
    const t = trail.current;
    const { position, aBorn } = points.current.geometry.attributes;
    if (!carpetPose.ridden || carpetPose.s < t.last) t.last = carpetPose.s;
    if (carpetPose.ridden && !reduced.current && carpetPose.s - t.last > D.every) {
      t.last = carpetPose.s;
      t.until = now + D.seconds;
      onCarpet([(Math.random() - 0.5) * 2 * D.spread[0], (Math.random() - 0.5) * 2 * D.spread[1], -LENGTH / 2], spot);
      position.setXYZ(t.next, ...spot);
      aBorn.setXY(t.next, now, Math.random());
      position.needsUpdate = aBorn.needsUpdate = true;
      t.next = (t.next + 1) % D.count;
    }
    points.current.visible = now < t.until;
    const { uNow, uPixels } = points.current.material.uniforms;
    uNow.value = now;
    uPixels.value = gl.domElement.height * camera.projectionMatrix.elements[5];
  });

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} visible={false} raycast={() => null} />;
}
