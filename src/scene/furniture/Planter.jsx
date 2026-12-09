'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';

/** Lathe profile: tapered body with a rolled lip, slightly inset for the soil. */
function planterProfile({ radiusTop: rt, radiusBottom: rb, height: h }) {
  const lip = 0.025;
  return [
    [0, 0], [rb, 0], [rb + 0.01, 0.02], [rt - 0.005, h - lip], [rt + 0.012, h - lip * 0.6],
    [rt + 0.012, h], [rt - 0.02, h], [rt - 0.03, h - 0.06], [0, h - 0.06],
  ].map(([x, y]) => new THREE.Vector2(x, y));
}

/** Sculpted terracotta / dark-stone planter with dark soil; `children` is the plant on the soil. */
export function Planter({ type, position, children }) {
  const cfg = FURNITURE.planters;
  const p = cfg[type];
  const geometry = useMemo(() => new THREE.LatheGeometry(planterProfile(p), 28), [p]);
  const soilY = p.height - cfg.soilInset;

  return (
    <group position={position}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color={p.color} roughness={p.roughness} />
      </mesh>
      <mesh position={[0, soilY, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[p.radiusTop - 0.025, 24]} />
        <meshStandardMaterial color={cfg.soilColor} roughness={1} />
      </mesh>
      <group position={[0, soilY, 0]}>{children}</group>
    </group>
  );
}
