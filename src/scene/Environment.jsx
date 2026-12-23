'use client';

import { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { useEnvironment } from '@react-three/drei';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { environmentMap, prefilterEnvironment } from '@/scene/lighting/environmentMap';

/**
 * Real 2K Poly Haven daylight HDRI used ONLY as image-based lighting. The visible
 * backdrop is the crisp procedural SkyDome, so views through the glazing never show a
 * blurry stretched HDRI. Indoors, ZoneReflectionProbes swaps in each room's own probe.
 */
export function Environment() {
  const { fog } = SCENE_CONFIG;
  const { environment: env } = LIGHTING_CONFIG;
  const get = useThree((s) => s.get);
  const equirect = useEnvironment({ files: ASSETS_CONFIG.hdri });

  useLayoutEffect(() => {
    const { gl, scene } = get();
    const target = prefilterEnvironment(gl, equirect);
    environmentMap.texture = target.texture;
    scene.environment = target.texture;
    scene.environmentIntensity = env.intensity;
    scene.environmentRotation.set(0, env.rotationY, 0);
    return () => {
      scene.environment = null;
      environmentMap.texture = null;
      target.dispose();
    };
  }, [get, equirect, env]);

  return <fogExp2 attach="fog" args={[fog.color, fog.density]} />;
}
