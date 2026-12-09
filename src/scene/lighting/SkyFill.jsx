'use client';

import { useBakedScale } from '@/baking/useBakedScale';
import { LIGHTING_CONFIG } from '@/config/lighting.config';

/** Restrained cool-sky / warm-ground hemisphere bounce (HDRI IBL does the rest). */
export function SkyFill() {
  const { fill } = LIGHTING_CONFIG;
  const scale = useBakedScale('hemisphere');
  return (
    <hemisphereLight
      skyColor={fill.hemisphereSky}
      groundColor={fill.hemisphereGround}
      intensity={fill.hemisphereIntensity * scale}
    />
  );
}
