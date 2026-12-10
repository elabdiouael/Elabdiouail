'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { shadowRefresh } from '@/lib/shadowRefresh';
import { useGameStore } from '@/store/useGameStore';

/**
 * The architecture and props never move, so the sun shadow map is re-rendered
 * only for a few frames after the scene becomes ready or the quality preset
 * changes (or while a time-of-day mood fades), instead of re-drawing every
 * caster every frame.
 */
export function StaticShadowBaker() {
  const get = useThree((s) => s.get);
  const sceneReady = useGameStore((s) => s.sceneReady);
  const quality = useGameStore((s) => s.quality);
  const framesLeft = useRef(QUALITY_CONFIG.shadowBakeFrames);

  useEffect(() => {
    const { shadowMap } = get().gl;
    shadowMap.autoUpdate = false;
    shadowMap.needsUpdate = true;
    return () => {
      shadowMap.autoUpdate = true;
    };
  }, [get]);

  useEffect(() => {
    framesLeft.current = QUALITY_CONFIG.shadowBakeFrames;
  }, [sceneReady, quality]);

  useFrame((state) => {
    if (shadowRefresh.frames > 0) {
      shadowRefresh.frames -= 1;
      state.gl.shadowMap.needsUpdate = true;
    }
    if (framesLeft.current <= 0) return;
    framesLeft.current -= 1;
    state.gl.shadowMap.needsUpdate = true;
  });

  return null;
}
