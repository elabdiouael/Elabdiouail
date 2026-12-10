'use client';

import { MUSEUM } from '@/config/museum.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { Planter } from '@/scene/furniture/Planter';

/** Scanned rocks / boulders on the gravel and the sculptural feature tree. */
export function CourtyardPlanting() {
  const c = MUSEUM.courtyard;
  const t = c.featureTree;
  return (
    <group>
      {c.rocks.map(([slot, x, z, height, rotY]) => (
        <ArchvizModel key={`${slot}:${x}:${z}`} slot={slot} height={height} position={[x, c.groundY - 0.03, z]} rotation={[0, rotY, 0]} />
      ))}
      <Planter type={t.planter} position={[t.pos[0], c.groundY, t.pos[1]]}>
        <ArchvizModel slot={t.slot} height={t.height} rotation={[0, t.rotY, 0]} />
      </Planter>
    </group>
  );
}
