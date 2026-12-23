'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { MUSEUM } from '@/config/museum.config';
import { LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';

/** Stretched-fabric luminous ceiling over the foyer seats, in a slim dark frame with one brass rib per bay. */
export function FoyerLaylight() {
  const { laylight: l } = CINEMA.foyer;
  const ref = useRef(null);
  const color = useMemo(() => new THREE.Color(l.color).multiplyScalar(l.intensity), [l]);
  const w = l.x[1] - l.x[0];
  const d = l.z[1] - l.z[0];
  const bays = Array.from({ length: l.bays - 1 }, (_, i) => -w / 2 + (w * (i + 1)) / l.bays);
  useFrame(() => ref.current?.color.copy(color).multiply(LIGHT_LAYERS.house.value));
  return (
    <group position={[(l.x[0] + l.x[1]) / 2, MUSEUM.zones.wingB.h, (l.z[0] + l.z[1]) / 2]}>
      <mesh position={[0, -l.drop / 2, 0]}>
        <boxGeometry args={[w + l.frame * 2, l.drop, d + l.frame * 2]} />
        <meshStandardMaterial color={CINEMA.colors.trim} roughness={0.6} />
      </mesh>
      <mesh position={[0, -l.drop - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}>
        <planeGeometry args={[w, d]} />
        <meshBasicMaterial ref={ref} />
      </mesh>
      {bays.map((x) => (
        <mesh key={x} position={[x, -l.drop - 0.008, 0]}>
          <boxGeometry args={[l.rib, 0.014, d]} />
          <meshStandardMaterial color={CINEMA.colors.brass} metalness={0.85} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}
