'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** Woven linen upholstery for sedari mattresses / cushions (sheen 0.85, sheenRoughness 0.55). */
export function UpholsteryMaterial({ color = '#ece4d6', repeat = [3, 3], sheenColor }) {
  const c = SCENE_CONFIG.fabric;
  return (
    <PBRMaterial
      slot="linen"
      useAlbedo={false}
      physical
      repeat={repeat}
      color={color}
      normalScale={c.upholsteryNormalScale}
      roughness={1}
      sheen={c.sheen}
      sheenRoughness={c.sheenRoughness}
      sheenColor={sheenColor || c.sheenColor}
    />
  );
}
