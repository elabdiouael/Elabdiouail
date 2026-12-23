'use client';

import { CoveStrips } from '@/scene/lighting/CoveStrips';
import { CinemaMood } from '@/scene/lighting/CinemaMood';
import { MoodDirector } from '@/scene/lighting/MoodDirector';
import { CinemaSconces } from '@/scene/lighting/CinemaSconces';
import { EyeAdaptation } from '@/scene/lighting/EyeAdaptation';
import { FeatureWallGlow } from '@/scene/lighting/FeatureWallGlow';
import { LightLayers } from '@/scene/lighting/LightLayers';
import { MonolithFloorGlow } from '@/scene/lighting/MonolithFloorGlow';
import { PortalLights } from '@/scene/lighting/PortalLights';
import { PracticalLights } from '@/scene/lighting/PracticalLights';
import { ScreenBounceLights } from '@/scene/lighting/ScreenBounceLights';
import { SkyFill } from '@/scene/lighting/SkyFill';
import { SunLight } from '@/scene/lighting/SunLight';
import { TrackLighting } from '@/scene/lighting/TrackLighting';
import { WallWashDecals } from '@/scene/lighting/WallWashDecals';
import { ZoneReflectionProbes } from '@/scene/lighting/ZoneReflectionProbes';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/**
 * Museum light rig: restrained IBL/hemisphere fill + one baked-shadow golden sun
 * + tiered sky portals + two warm practicals + live screen bounce, per-room
 * reflection probes and eye adaptation. Track heads, wall-wash pools and
 * LED coves are geometry/decals with no per-pixel lighting cost. With Cycles
 * lightmaps loaded, the fill lights and glow decals unmount: only the sun is real-time.
 */
export function LightingRig() {
  const baked = useLightingStore(selectBakedActive);
  return (
    <>
      <SkyFill />
      <SunLight />
      <PortalLights />
      <PracticalLights />
      <ScreenBounceLights />
      <ZoneReflectionProbes />
      <EyeAdaptation />
      <MoodDirector />
      <CinemaMood />
      <LightLayers />
      <CinemaSconces />
      <TrackLighting />
      <WallWashDecals />
      <CoveStrips />
      {!baked && <FeatureWallGlow />}
      {!baked && <MonolithFloorGlow />}
    </>
  );
}
