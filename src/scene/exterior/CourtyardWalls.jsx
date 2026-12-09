'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

const WALLS = [
  { key: 'n', pos: [0, -24.5], size: [52, 0.45], hedge: [0, -23.6], hedgeSize: [48, 1.2] },
  { key: 's', pos: [0, 24.5], size: [52, 0.45], hedge: [0, 23.6], hedgeSize: [48, 1.2] },
  { key: 'w', pos: [-25.5, 0], size: [0.45, 49], hedge: [-24.6, 0], hedgeSize: [1.2, 46] },
  { key: 'e', pos: [25.5, 0], size: [0.45, 49], hedge: [24.6, 0], hedgeSize: [1.2, 46] },
];

/** Sunlit ochre lime-plastered riad garden walls with limestone coping and a laurel hedge. */
export function CourtyardWalls() {
  const { exterior: ex } = SCENE_CONFIG;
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
          <mesh position={[w.hedge[0], 0.65, w.hedge[1]]} receiveShadow>
            <boxGeometry args={[w.hedgeSize[0], 1.3, w.hedgeSize[1]]} />
            <meshStandardMaterial color={ex.hedgeColor} roughness={0.92} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
