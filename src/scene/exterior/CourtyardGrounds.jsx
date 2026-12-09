'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

const TERRACES = [
  { key: 'w', pos: [-15.2, 0, 0], size: [7.8, 34] },
  { key: 'e', pos: [15.2, 0, 0], size: [7.8, 34] },
  { key: 's', pos: [0, 0, 15.8], size: [24, 6.8] },
  { key: 'n', pos: [0, 0, -15.8], size: [24, 6.8] },
];

/** Garden ground, sunlit terracotta patio terraces and a reflecting pool — all below interior floor level. */
export function CourtyardGrounds() {
  const { exterior: ex } = SCENE_CONFIG;
  const terraceY = ex.terraceTopY - ex.terraceThickness / 2;

  return (
    <group>
      <WorldBox
        args={[ex.groundSize, 0.12, ex.groundSize]}
        position={[0, ex.groundTopY - 0.06, 0]}
        tile={ex.grassTileMeters}
        receiveShadow
      >
        <PBRMaterial slot="grass" color={ex.grassColor} normalScale={1} roughness={1} />
      </WorldBox>

      {TERRACES.map((t) => (
        <WorldBox
          key={t.key}
          args={[t.size[0], ex.terraceThickness, t.size[1]]}
          position={[t.pos[0], terraceY, t.pos[2]]}
          tile={ex.patioTileMeters}
          uvOffset={[t.pos[0] / ex.patioTileMeters, t.pos[2] / ex.patioTileMeters]}
          receiveShadow
        >
          <PBRMaterial slot="patioTiles" color={ex.patioColor} normalScale={0.8} roughness={0.95} />
        </WorldBox>
      ))}

      <mesh position={[-14.5, ex.terraceTopY + 0.008, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.02, 10.2]} />
        <meshPhysicalMaterial color={ex.poolColor} roughness={0.04} metalness={0.1} clearcoat={1} />
      </mesh>
    </group>
  );
}
