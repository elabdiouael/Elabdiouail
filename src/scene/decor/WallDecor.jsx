'use client';

import { DECOR } from '@/config/decor.config';
import { wallMount } from '@/data/placements';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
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
      {DECOR.signs.map((s) => (
        <ZoneGroup key={s.key} at={roomOf(s)}>
          <RoomSign sign={s} />
        </ZoneGroup>
      ))}
      {DECOR.artworks.map((a) => (
        <ZoneGroup key={a.key} at={roomOf(a)}>
          <ArtFrame art={a} />
        </ZoneGroup>
      ))}
    </group>
  );
}
