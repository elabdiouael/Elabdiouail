'use client';

import { useEffect, useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { createArchPrintTexture } from '@/scene/props/createArchPrintTexture';

/** Minimal framed Moroccan architectural print (oak frame, ivory mat, glazed). */
export function FramedPrint({ position, rotation, variant = 0 }) {
  const { microDetails: m } = SCENE_CONFIG;
  const [w, h] = m.printSize;
  const texture = useMemo(() => createArchPrintTexture(variant), [variant]);
  useEffect(() => () => texture?.dispose(), [texture]);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, m.printDepth / 2]} castShadow receiveShadow>
        <boxGeometry args={[w + m.printFrame * 2, h + m.printFrame * 2, m.printDepth]} />
        <meshStandardMaterial color={m.printFrameColor} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, m.printDepth + 0.001]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={texture || null} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, m.printDepth + 0.003]}>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial transparent opacity={0.06} roughness={0.04} clearcoat={1} />
      </mesh>
    </group>
  );
}
