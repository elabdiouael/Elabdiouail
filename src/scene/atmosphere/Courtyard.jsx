'use client';

import { useEffect } from 'react';
import { Butterflies } from '@/scene/atmosphere/Butterflies';
import { BambooGrove } from '@/scene/exterior/BambooGrove';
import { CourtyardPergola } from '@/scene/exterior/CourtyardPergola';
import { CourtyardPlanting } from '@/scene/exterior/CourtyardPlanting';
import { CourtyardEnclosure } from '@/scene/exterior/CourtyardEnclosure';
import { CourtyardUplights } from '@/scene/exterior/CourtyardUplights';
import { disposeCourtyardTextures } from '@/scene/exterior/courtyardTextures';
import { Fountain } from '@/scene/exterior/fountain/Fountain';
import { TreeCrowns } from '@/scene/exterior/TreeCrowns';
import { ZenGround } from '@/scene/exterior/ZenGround';

/** Compact zen courtyard beyond the lounge glazing (4–6 m deep, fully enclosed). */
export function Courtyard() {
  useEffect(() => () => disposeCourtyardTextures(), []);
  return (
    <group>
      <ZenGround />
      <CourtyardEnclosure />
      <CourtyardPergola />
      <TreeCrowns />
      <BambooGrove />
      <CourtyardPlanting />
      <CourtyardUplights />
      <Fountain />
      <Butterflies />
    </group>
  );
}
