'use client';

import { PortalLights } from '@/scene/lighting/PortalLights';
import { SkyFill } from '@/scene/lighting/SkyFill';
import { SunLight } from '@/scene/lighting/SunLight';
import { TrackLighting } from '@/scene/lighting/TrackLighting';

/** Museum light rig: IBL fill + one baked-shadow sun + sky portals + warm track spots. */
export function LightingRig() {
  return (
    <>
      <SkyFill />
      <SunLight />
      <PortalLights />
      <TrackLighting />
    </>
  );
}
