'use client';

import { LIGHTING_CONFIG } from '@/config/lighting.config';

/** Minimal ambient + cool-sky / warm-ground hemisphere bounce (HDRI IBL does the heavy lifting). */
export function SkyFill() {
  const { fill } = LIGHTING_CONFIG;
  return (
    <>
      <ambientLight intensity={fill.ambientIntensity} color={fill.ambientColor} />
      <hemisphereLight
        skyColor={fill.hemisphereSky}
        groundColor={fill.hemisphereGround}
        intensity={fill.hemisphereIntensity}
      />
    </>
  );
}
