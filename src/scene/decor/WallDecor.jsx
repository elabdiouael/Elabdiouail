'use client';

import { DECOR } from '@/config/decor.config';
import { wallMount } from '@/data/placements';
import { ZoneBatches } from '@/scene/visibility/ZoneBatches';
import { ArtFrame } from './ArtFrame';
import { RoomSign } from './RoomSign';

/** Floor position [x, z] just in front of a wall mount (decides the room it belongs to). */
const roomOf = (d) => {
  const p = wallMount(d.wall, d.along, d.side, 0, 0.05).position;
  return [p[0], p[2]];
};

/** Room signs above every doorway + framed prints, all from decor.config.js. */
export function WallDecor() {
  return (
    <group>
      <ZoneBatches items={DECOR.signs} at={roomOf} render={(s) => <RoomSign key={s.key} sign={s} />} />
      <ZoneBatches items={DECOR.artworks} at={roomOf} render={(a) => <ArtFrame key={a.key} art={a} />} />
    </group>
  );
}
