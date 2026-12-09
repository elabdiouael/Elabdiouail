'use client';

import { Courtyard } from '@/scene/atmosphere/Courtyard';
import { DustMotes } from '@/scene/atmosphere/DustMotes';
import { SkyDome } from '@/scene/atmosphere/SkyDome';
import { VolumetricSunbeams } from '@/scene/atmosphere/VolumetricSunbeams';
import { WindClock } from '@/scene/atmosphere/WindClock';

/** Sky, courtyard, sunbeams, dust and the shared wind clock (no colliders). */
export function AtmosphereLayer() {
  return (
    <>
      <SkyDome />
      <WindClock />
      <Courtyard />
      <VolumetricSunbeams />
      <DustMotes />
    </>
  );
}
