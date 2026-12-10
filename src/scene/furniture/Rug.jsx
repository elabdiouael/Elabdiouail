'use client';

import { FURNITURE } from '@/config/furniture.config';
import { getRugTextures } from '@/scene/furniture/rugTexture';

/** Thin woven wool slab (top at y = thickness, bottom flush on the floor). */
export function Rug({ rug }) {
  const t = FURNITURE.rugThickness;
  const tex = getRugTextures(rug.key, rug.palette, rug.textureSize);
  return (
    <mesh position={[rug.center[0], t / 2, rug.center[1]]} rotation={[0, rug.rotY, 0]} receiveShadow matrixAutoUpdate={false}
      onUpdate={(m) => m.updateMatrix()}>
      <boxGeometry args={[rug.size[0], t, rug.size[1]]} />
      <meshStandardMaterial map={tex.map} bumpMap={tex.bumpMap} bumpScale={0.6} roughness={0.95} envMapIntensity={0.4} />
    </mesh>
  );
}
