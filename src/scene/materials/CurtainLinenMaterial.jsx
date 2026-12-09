'use client';

import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** Translucent pleated linen (scanned rough_linen + sheen + light transmission). */
export function CurtainLinenMaterial({ repeat = [2, 4] }) {
  const c = SCENE_CONFIG.fabric;
  return (
    <PBRMaterial
      slot="linen"
      useAlbedo={false}
      physical
      repeat={repeat}
      color={SCENE_CONFIG.colors.linenCurtain}
      normalScale={c.curtainNormalScale}
      roughness={1}
      sheen={c.sheen}
      sheenRoughness={c.sheenRoughness}
      sheenColor={c.sheenColor}
      transmission={c.curtainTransmission}
      thickness={c.curtainThickness}
      side={THREE.DoubleSide}
    />
  );
}
