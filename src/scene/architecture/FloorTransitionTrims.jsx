'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

/** Four brushed-brass threshold strips framing the limestone hall (stone → oak transition). */
export function FloorTransitionTrims({ stoneWidth, stoneDepth, centerZ }) {
  const { floorLayers: fl, colors } = SCENE_CONFIG;
  const t = fl.trimWidth;
  const h = fl.trimHeight;
  const strips = [
    { key: 'n', pos: [0, h / 2, centerZ - stoneDepth / 2 - t / 2], args: [stoneWidth + t * 2, h, t] },
    { key: 's', pos: [0, h / 2, centerZ + stoneDepth / 2 + t / 2], args: [stoneWidth + t * 2, h, t] },
    { key: 'w', pos: [-stoneWidth / 2 - t / 2, h / 2, centerZ], args: [t, h, stoneDepth] },
    { key: 'e', pos: [stoneWidth / 2 + t / 2, h / 2, centerZ], args: [t, h, stoneDepth] },
  ];
  return (
    <group>
      {strips.map((s) => (
        <mesh key={s.key} position={s.pos} receiveShadow>
          <boxGeometry args={s.args} />
          <meshStandardMaterial color={colors.brass} metalness={0.9} roughness={0.32} />
        </mesh>
      ))}
    </group>
  );
}
