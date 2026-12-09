'use client';

import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { MUSEUM } from '@/config/museum.config';
import { wallMount } from '@/data/placements';
import { getCoveGlowTexture } from '@/scene/lighting/lightTextures';

/** Baked warm cove wash on the wall behind the floating oak feature slats (concealed LEDs). */
export function FeatureWallGlow() {
  const f = MUSEUM.featureWall;
  const { color, featureGlow } = LIGHTING_CONFIG.cove;
  const mount = wallMount('southAtrium', 0, -1, MUSEUM.reveal.height + f.h / 2, 0.003);
  return (
    <mesh position={mount.position} rotation={mount.rotation} renderOrder={1} raycast={() => null}>
      <planeGeometry args={[f.w + 0.2, f.h]} />
      <meshBasicMaterial color={color} map={getCoveGlowTexture(featureGlow.textureSize)} transparent opacity={featureGlow.opacity}
        blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
