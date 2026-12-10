'use client';

import { DECOR } from '@/config/decor.config';
import { ArtFrame } from './ArtFrame';
import { RoomSign } from './RoomSign';

/** Room signs above every doorway + framed prints, all from decor.config.js. */
export function WallDecor() {
  return (
    <group>
      {DECOR.signs.map((s) => (
        <RoomSign key={s.key} sign={s} />
      ))}
      {DECOR.artworks.map((a) => (
        <ArtFrame key={a.key} art={a} />
      ))}
    </group>
  );
}
