'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { windUniforms } from '@/scene/atmosphere/windSway';

/** Advances the shared wind time (frozen for prefers-reduced-motion). */
export function WindClock() {
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  useFrame((_, delta) => {
    if (!reduced) windUniforms.uWindTime.value += delta;
  });
  return null;
}
