'use client';

import { useMemo } from 'react';
import { FURNITURE } from '@/config/furniture.config';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';
import { drawMuseumLabel } from './drawMuseumLabel';

/** Angled brushed-metal object label on a slim floor stand, beside a plinth. */
export function MuseumLabel({ label, position }) {
  const c = FURNITURE.plinthLabel;
  const data = useMemo(() => label, [label]);
  const texture = useCanvasTexture(drawMuseumLabel, c.canvasWidth, Math.round((c.canvasWidth * c.h) / c.w), data);
  const steel = getSteelMaterial();
  return (
    <group position={position}>
      <mesh position={[0, c.height / 2, 0]} material={steel} castShadow>
        <cylinderGeometry args={[0.012, 0.012, c.height, 10]} />
      </mesh>
      <mesh position={[0, 0.005, 0]} material={steel} receiveShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.01, 24]} />
      </mesh>
      <group position={[0, c.height, 0]} rotation={[-c.tilt, 0, 0]}>
        <mesh material={steel} castShadow>
          <boxGeometry args={[c.w + 0.02, c.h + 0.02, 0.008]} />
        </mesh>
        <mesh position={[0, 0, 0.0045]}>
          <planeGeometry args={[c.w, c.h]} />
          <meshStandardMaterial map={texture} metalness={0.55} roughness={0.38} />
        </mesh>
      </group>
    </group>
  );
}
