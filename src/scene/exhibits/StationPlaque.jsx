'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { drawStationPlaque } from '@/scene/exhibits/drawStationPlaque';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';

const PX_PER_M = 1400;

/** Angled wall-mounted museum description plaque beside a screen. */
export function StationPlaque({ exhibit, position }) {
  const { plaque } = SCENE_CONFIG.station;
  const texture = useCanvasTexture(drawStationPlaque, Math.round(plaque.w * PX_PER_M), Math.round(plaque.h * PX_PER_M), exhibit);
  return (
    <group position={position} rotation={[-plaque.tilt, 0, 0]}>
      <mesh castShadow receiveShadow position={[0, 0, plaque.depth / 2]}>
        <boxGeometry args={[plaque.w, plaque.h, plaque.depth]} />
        <meshStandardMaterial color="#e9e5dd" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, plaque.depth + 0.0008]}>
        <planeGeometry args={[plaque.w * 0.98, plaque.h * 0.98]} />
        <meshStandardMaterial map={texture} roughness={0.82} />
      </mesh>
    </group>
  );
}
