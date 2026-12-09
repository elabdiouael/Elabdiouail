'use client';

import { useEffect } from 'react';
import { BambooGrove } from '@/scene/exterior/BambooGrove';
import { CourtyardEnclosure } from '@/scene/exterior/CourtyardEnclosure';
import { CourtyardUplights } from '@/scene/exterior/CourtyardUplights';
import { disposeCourtyardTextures } from '@/scene/exterior/courtyardTextures';
import { ZenGround } from '@/scene/exterior/ZenGround';

/** Compact zen courtyard beyond the lounge glazing (4–6 m deep, fully enclosed). */
export function Courtyard() {
  useEffect(() => () => disposeCourtyardTextures(), []);
  return (
    <group>
      <ZenGround />
      <CourtyardEnclosure />
      <BambooGrove />
      <CourtyardUplights />
    </group>
  );
}
