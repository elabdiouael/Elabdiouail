'use client';

import { CoveStrips } from '@/scene/lighting/CoveStrips';
import { FeatureWallGlow } from '@/scene/lighting/FeatureWallGlow';
import { MonolithFloorGlow } from '@/scene/lighting/MonolithFloorGlow';
import { PortalLights } from '@/scene/lighting/PortalLights';
import { PracticalLights } from '@/scene/lighting/PracticalLights';
import { SkyFill } from '@/scene/lighting/SkyFill';
import { SunLight } from '@/scene/lighting/SunLight';
import { TrackLighting } from '@/scene/lighting/TrackLighting';
import { WallWashDecals } from '@/scene/lighting/WallWashDecals';

/**
 * Museum light rig: restrained IBL/hemisphere fill + one baked-shadow golden sun
 * + tiered sky portals + two warm practicals. Track heads, wall-wash pools and
 * LED coves are geometry/decals with no per-pixel lighting cost.
 */
export function LightingRig() {
  return (
    <>
      <SkyFill />
      <SunLight />
      <PortalLights />
      <PracticalLights />
      <TrackLighting />
      <WallWashDecals />
      <CoveStrips />
      <FeatureWallGlow />
      <MonolithFloorGlow />
    </>
  );
}
