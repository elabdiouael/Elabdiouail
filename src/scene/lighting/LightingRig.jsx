'use client';

import { DustMotes } from '@/scene/lighting/DustMotes';
import { PracticalLights } from '@/scene/lighting/PracticalLights';
import { SkyFill } from '@/scene/lighting/SkyFill';
import { SunLight } from '@/scene/lighting/SunLight';
import { VolumetricSunbeams } from '@/scene/lighting/VolumetricSunbeams';
import { WindowPortalLights } from '@/scene/lighting/WindowPortalLights';

/** Complete archviz lighting: IBL fill + sun + window portals + practicals + atmosphere. */
export function LightingRig() {
  return (
    <>
      <SkyFill />
      <SunLight />
      <WindowPortalLights />
      <PracticalLights />
      <VolumetricSunbeams />
      <DustMotes />
    </>
  );
}
