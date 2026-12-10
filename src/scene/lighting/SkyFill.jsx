'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBakedScale } from '@/baking/useBakedScale';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { moodState } from '@/lib/moodState';

/** Restrained cool-sky / warm-ground hemisphere bounce (HDRI IBL does the rest); follows the mood. */
export function SkyFill() {
  const { fill } = LIGHTING_CONFIG;
  const scale = useBakedScale('hemisphere');
  const ref = useRef(null);
  useFrame(() => {
    if (ref.current) ref.current.intensity = fill.hemisphereIntensity * scale * moodState.hemiK;
  });
  return (
    <hemisphereLight
      ref={ref}
      skyColor={fill.hemisphereSky}
      groundColor={fill.hemisphereGround}
      intensity={fill.hemisphereIntensity * scale}
    />
  );
}
