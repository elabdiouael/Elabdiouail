'use client';

import { useSyncExternalStore } from 'react';
import { presetDpr } from '@/config/quality.config';

function subscribe(onChange) {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
}

/** Highest pixel ratio a preset allows in the current window (its pixel budget). */
export function usePresetDpr(preset) {
  return useSyncExternalStore(
    subscribe,
    () => presetDpr(preset, window.innerWidth, window.innerHeight, window.devicePixelRatio),
    () => 1,
  );
}
