'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useGameStore } from '@/store/useGameStore';

export function ExhibitSpotlight({ projectId }) {
  const { lighting, colors } = SCENE_CONFIG;
  const lightRef = useRef(null);
  const targetRef = useRef(null);

  useEffect(() => {
    if (lightRef.current && targetRef.current) {
      lightRef.current.target = targetRef.current;
      targetRef.current.updateMatrixWorld();
    }
  }, []);

  useFrame((_, delta) => {
    const light = lightRef.current;
    if (!light) return;

    const isFocused = useGameStore.getState().focusedId === projectId;
    const goalIntensity = isFocused
      ? lighting.exhibitSpotFocusedIntensity
      : lighting.exhibitSpotIdleIntensity;

    light.intensity = THREE.MathUtils.damp(
      light.intensity,
      goalIntensity,
      INTERACTION_CONFIG.spotlightLerpSpeed,
      delta
    );
  });

  return (
    <>
      <object3D ref={targetRef} position={[0, 0, 0]} />
      <spotLight
        ref={lightRef}
        position={[0, lighting.exhibitSpotOffsetUp, lighting.exhibitSpotOffsetOut]}
        intensity={lighting.exhibitSpotIdleIntensity}
        angle={lighting.exhibitSpotAngle}
        penumbra={lighting.exhibitSpotPenumbra}
        distance={lighting.exhibitSpotDistance}
        color={colors.sunColor}
        castShadow={false}
      />
    </>
  );
}
