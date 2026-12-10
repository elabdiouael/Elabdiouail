'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useBakedScale } from '@/baking/useBakedScale';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { moodState } from '@/lib/moodState';
import { fitDirectionalShadow } from '@/utils/fitDirectionalShadow';

/** Golden-hour ~5000K sun: tight fitted shadow frustum, calibrated bias, PCF soft radius. */
export function SunLight() {
  const { sun } = LIGHTING_CONFIG;
  const quality = useQualityPreset();
  const bakedScale = useBakedScale('sun');
  const lightRef = useRef(null);
  const invalidate = useThree((s) => s.invalidate);

  const position = useMemo(() => {
    const dir = new THREE.Vector3(...sun.direction).normalize().multiplyScalar(sun.distance);
    return dir.add(new THREE.Vector3(...sun.target)).toArray();
  }, [sun.direction, sun.distance, sun.target]);

  useLayoutEffect(() => {
    const light = lightRef.current;
    if (!light) return;
    // Static target: set once and bake its world matrix (it is not part of the scene graph).
    light.target.position.set(...sun.target);
    light.target.updateMatrixWorld();
    light.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
    light.shadow.radius = quality.shadowRadius;
    light.shadow.map?.dispose();
    light.shadow.map = null;
    fitDirectionalShadow(light, sun.shadowBounds.min, sun.shadowBounds.max, sun.shadowMargin);
    light.shadow.needsUpdate = true;
    invalidate();
  }, [quality.shadowMapSize, quality.shadowRadius, sun, position, invalidate]);

  // Time-of-day: follow the live mood (direction, colour, strength) and refit the frustum.
  const applied = useRef(-1);
  useFrame(() => {
    const light = lightRef.current;
    if (!light || applied.current === moodState.version) return;
    applied.current = moodState.version;
    light.position.copy(moodState.sunDir).multiplyScalar(sun.distance).add(light.target.position);
    light.color.copy(moodState.sunColor);
    light.intensity = sun.intensity * bakedScale * moodState.sunK;
    fitDirectionalShadow(light, sun.shadowBounds.min, sun.shadowBounds.max, sun.shadowMargin);
  });

  return (
    <directionalLight
      ref={lightRef}
      position={position}
      intensity={sun.intensity * bakedScale}
      color={sun.color}
      castShadow
      shadow-bias={sun.shadowBias}
      shadow-normalBias={sun.shadowNormalBias}
    />
  );
}
