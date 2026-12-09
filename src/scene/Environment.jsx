'use client';

import { Environment as DreiEnvironment } from '@react-three/drei';
import { useBakedScale } from '@/baking/useBakedScale';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Real 2K Poly Haven daylight HDRI (RGBELoader → PMREMGenerator via drei) used
 * ONLY as image-based lighting. The visible backdrop is the crisp procedural
 * SkyDome, so views through the glazing never show a blurry stretched HDRI.
 */
export function Environment() {
  const { fog } = SCENE_CONFIG;
  const { environment: env } = LIGHTING_CONFIG;
  const scale = useBakedScale('environment');

  return (
    <>
      <fogExp2 attach="fog" args={[fog.color, fog.density]} />
      <DreiEnvironment
        files={ASSETS_CONFIG.hdri}
        background={false}
        environmentIntensity={env.intensity * scale}
        environmentRotation={[0, env.rotationY, 0]}
      />
    </>
  );
}
