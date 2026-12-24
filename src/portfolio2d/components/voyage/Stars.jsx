'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { shipSpeed } from '@/portfolio2d/components/voyage/shipSpeed';
import { starFragment, starVertex } from '@/portfolio2d/components/voyage/starShader';

const { stars } = VOYAGE;
const goal = new THREE.Vector3();
const seeded = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/** The stars around the ship, one draw call; they stretch into streaks as it speeds up. */
export function Stars({ count, still }) {
  const mesh = useRef(null);
  const geometry = useMemo(() => {
    const geo = new THREE.InstancedBufferGeometry();
    const plane = new THREE.PlaneGeometry(2, 2);
    geo.index = plane.index;
    geo.setAttribute('position', plane.getAttribute('position'));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, (_, i) => seeded(Math.floor(i / 4), i % 4)), 4));
    geo.instanceCount = count;
    return geo;
  }, [count]);
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: starVertex, fragmentShader: starFragment, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    uniforms: {
      uBox: { value: new THREE.Vector3(...stars.box) }, uMove: { value: new THREE.Vector3() }, uView: { value: new THREE.Vector2(1, 1) },
      uSize: { value: stars.size }, uTime: { value: 0 }, uColors: { value: stars.colors.map((c) => new THREE.Color(c)) },
    },
  }), []);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock, size }, delta) => {
    const u = mesh.current.material.uniforms;
    u.uTime.value = clock.elapsedTime;
    u.uView.value.set(size.width / 2, size.height / 2);
    if (still) return;
    // Where each star was a moment ago, seen from the ship.
    goal.copy(shipSpeed).multiplyScalar(stars.stretch);
    u.uMove.value.lerp(goal, 1 - Math.exp(-stars.damp * Math.min(delta, 0.05)));
  });
  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={-90} />;
}
