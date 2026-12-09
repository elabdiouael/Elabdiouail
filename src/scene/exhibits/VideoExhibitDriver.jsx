'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { updateVideoExhibits } from '@/scene/exhibits/videoExhibitManager';
import { useGameStore } from '@/store/useGameStore';

/** Runs the proximity video / preview scheduler once per frame. */
export function VideoExhibitDriver() {
  const { maxPlayingVideos } = useQualityPreset();
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  useFrame(({ camera }, delta) => {
    const { phase, isClassicView } = useGameStore.getState();
    const suspended = isClassicView || phase === 'inspect' || phase === 'paused';
    updateVideoExhibits(camera, delta, { maxPlaying: maxPlayingVideos, suspended, reducedMotion });
  });
  return null;
}
