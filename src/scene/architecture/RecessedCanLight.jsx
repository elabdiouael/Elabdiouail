'use client';

import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Low-profile downlight can (the ceiling slab is solid, so the can is built
 * downward from the ceiling plane): white outer collar, trim ring, deep dark
 * inner baffle and a warm emissive LED lens set back at the ceiling plane.
 * `position` is the ceiling underside point.
 */
export function RecessedCanLight({ position }) {
  const c = SCENE_CONFIG.recessedCan;
  return (
    <group position={position}>
      <mesh position={[0, -c.depth / 2, 0]}>
        <cylinderGeometry args={[c.trimRadius, c.trimRadius, c.depth, 40, 1, true]} />
        <meshStandardMaterial color={c.trimColor} roughness={0.45} />
      </mesh>
      <mesh position={[0, -c.depth, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[c.baffleRadius, c.trimRadius, 40]} />
        <meshStandardMaterial color={c.trimColor} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -c.depth / 2, 0]}>
        <cylinderGeometry args={[c.baffleRadius, c.baffleRadius, c.depth, 32, 1, true]} />
        <meshStandardMaterial color={c.baffleColor} roughness={0.55} metalness={0.4} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, -c.lensInset, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[c.lensRadius, 32]} />
        <meshStandardMaterial color="#fff6e6" emissive={c.lensEmissive} emissiveIntensity={c.lensIntensity} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -c.lensInset + 0.0005, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[c.lensRadius, c.baffleRadius, 32]} />
        <meshStandardMaterial color={c.baffleColor} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
