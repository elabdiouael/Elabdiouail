'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { getDropShadowTexture } from '@/scene/lighting/lightTextures';

/**
 * Baked soft shadow on the wall behind a frame floating `standoff` meters off it
 * (the texture's blurred rectangle fills 80% of the plane, hence the 1.25 factor).
 */
export function FrameDropShadow({ w, h, standoff }) {
  const s = SCENE_CONFIG.dropShadow;
  return (
    <mesh position={[0, s.offsetY, -standoff + 0.002]} renderOrder={1} raycast={() => null}>
      <planeGeometry args={[(w + s.spread) * 1.25, (h + s.spread) * 1.25]} />
      <meshBasicMaterial color="#000000" map={getDropShadowTexture(s.textureSize)} transparent opacity={s.opacity} depthWrite={false} />
    </mesh>
  );
}
