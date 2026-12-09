'use client';

import { useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** `inward` points from the wall toward the villa (used to set the planting line). */
const WALLS = [
  { key: 'n', pos: [0, -24.5], size: [52, 0.45], inward: [0, 1] },
  { key: 's', pos: [0, 24.5], size: [52, 0.45], inward: [0, -1] },
  { key: 'w', pos: [-25.5, 0], size: [0.45, 49], inward: [1, 0] },
  { key: 'e', pos: [25.5, 0], size: [0.45, 49], inward: [-1, 0] },
];

const fract = (v) => v - Math.floor(v);
const rand = (i, seed) => fract(Math.sin(i * 127.1 + seed * 311.7) * 43758.5453);

/** Deterministic row of real scanned shrubs along each wall, with varied size and heading. */
function buildWallShrubs(ex) {
  const [hMin, hMax] = ex.wallShrubHeights;
  const shrubs = [];
  WALLS.forEach((w, wi) => {
    const length = Math.max(w.size[0], w.size[1]) - ex.wallShrubSpacing;
    const count = Math.floor(length / ex.wallShrubSpacing);
    for (let i = 0; i <= count; i += 1) {
      const id = wi * 100 + i;
      const along = -length / 2 + i * ex.wallShrubSpacing + (rand(id, 3) - 0.5) * ex.wallShrubSpacing * 0.4;
      const inset = ex.wallShrubInset + rand(id, 5) * 0.5;
      const x = w.inward[0] !== 0 ? w.pos[0] + w.inward[0] * inset : along;
      const z = w.inward[1] !== 0 ? w.pos[1] + w.inward[1] * inset : along;
      shrubs.push({
        key: `${w.key}${i}`,
        slot: rand(id, 7) > 0.5 ? 'shrubA' : 'shrubB',
        height: hMin + rand(id, 11) * (hMax - hMin),
        position: [x, ex.groundTopY, z],
        rotation: [0, rand(id, 13) * Math.PI * 2, 0],
      });
    }
  });
  return shrubs;
}

/** Sunlit ochre lime-plastered riad garden walls with limestone coping and planted borders. */
export function CourtyardWalls() {
  const { exterior: ex } = SCENE_CONFIG;
  const shrubs = useMemo(() => buildWallShrubs(ex), [ex]);
  return (
    <group>
      {WALLS.map((w) => (
        <group key={w.key}>
          <WorldBox
            args={[w.size[0], ex.wallHeight, w.size[1]]}
            position={[w.pos[0], ex.wallHeight / 2, w.pos[1]]}
            tile={ex.plasterTileMeters}
            receiveShadow
          >
            <PBRMaterial slot="exteriorPlaster" color={ex.plasterColor} normalScale={0.9} roughness={0.95} />
          </WorldBox>
          <mesh position={[w.pos[0], ex.wallHeight + 0.05, w.pos[1]]}>
            <boxGeometry args={[w.size[0] + 0.14, 0.1, w.size[1] + 0.14]} />
            <meshStandardMaterial color={ex.copingColor} roughness={0.62} />
          </mesh>
        </group>
      ))}
      {shrubs.map(({ key, ...s }) => (
        <ArchvizModel key={key} {...s} />
      ))}
    </group>
  );
}
