'use client';

import { useEffect, useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { createBotanicalLeafGeometry } from '@/lib/createSculptedGeometries';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { CourtyardGrounds } from '@/scene/exterior/CourtyardGrounds';
import { CourtyardPalm } from '@/scene/exterior/CourtyardPalm';
import { CourtyardWalls } from '@/scene/exterior/CourtyardWalls';
import { OliveTree } from '@/scene/exterior/OliveTree';
import { EXTERIOR_PLANTING } from '@/scene/exterior/exteriorPlanting';

/** Sunlit Moroccan riad garden visible through every window. */
export function CourtyardExterior() {
  const { exterior: ex } = SCENE_CONFIG;
  const frondGeo = useMemo(() => createBotanicalLeafGeometry(2.15, 0.55, 0.72), []);
  useEffect(() => () => frondGeo.dispose(), [frondGeo]);

  return (
    <group>
      <CourtyardGrounds />
      <CourtyardWalls />
      {EXTERIOR_PLANTING.palms.map((p) => (
        <CourtyardPalm key={p.pos.join()} position={p.pos} scale={p.scale} frondGeo={frondGeo} />
      ))}
      {EXTERIOR_PLANTING.olives.map((o) => (
        <OliveTree key={o.pos.join()} position={o.pos} scale={o.scale} variant={o.variant} hasBlooms={o.blooms} />
      ))}
      {EXTERIOR_PLANTING.shrubs.map((s, idx) => (
        <ArchvizModel
          key={s.pos.join()}
          slot={idx % 2 ? 'shrubB' : 'shrubA'}
          height={ex.shrubHeights[idx % 2]}
          position={s.pos}
          rotation={[0, s.yaw, 0]}
        />
      ))}
    </group>
  );
}
