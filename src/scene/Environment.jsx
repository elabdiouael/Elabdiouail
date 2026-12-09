'use client';

import { Environment as DreiEnvironment } from '@react-three/drei';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Real 2K Poly Haven daylight HDRI (RGBELoader → PMREMGenerator via drei) used
 * both as physically-grounded IBL and as the synchronized sky backdrop, plus
 * soft atmospheric FogExp2 haze over the courtyard.
 */
export function Environment() {
  const { colors, fog } = SCENE_CONFIG;
  const { environment: env } = LIGHTING_CONFIG;
  const rotation = [0, env.rotationY, 0];

  return (
    <>
      <fogExp2 attach="fog" args={[colors.fog, fog.density]} />
      <DreiEnvironment
        files={ASSETS_CONFIG.hdri}
        background
        environmentIntensity={env.intensity}
        backgroundIntensity={env.backgroundIntensity}
        backgroundBlurriness={env.backgroundBlurriness}
        environmentRotation={rotation}
        backgroundRotation={rotation}
      />
    </>
  );
}
