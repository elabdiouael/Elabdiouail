'use client';

import { TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { CareerFittings } from './CareerFittings';
import { CareerObjects } from './CareerObjects';
import { CareerTarget } from './CareerTarget';

/** Everything in and on the earth wall of Wing A; the wall itself is part of the shell (buildCareerWall). */
export function CareerWall() {
  return (
    <group>
      <CareerObjects />
      <CareerFittings />
      {TIMELINE_EXHIBITS.map((e) => <CareerTarget key={e.id} exhibit={e} />)}
    </group>
  );
}
