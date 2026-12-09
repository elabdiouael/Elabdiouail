'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  ensureScreen,
  getScreenTexture,
  releaseScreen,
  retainScreen,
  subscribeScreen,
} from '@/scene/exhibits/videoExhibitManager';

/**
 * Current texture of a project screen (animated canvas preview or live
 * VideoTexture); re-renders only when the manager swaps the texture.
 */
export function useScreenTexture(exhibit) {
  // Created synchronously so the very first render already shows the canvas preview.
  if (typeof document !== 'undefined') ensureScreen(exhibit);
  useEffect(() => {
    retainScreen(exhibit);
    return () => releaseScreen(exhibit.id);
  }, [exhibit]);
  return useSyncExternalStore(
    (cb) => subscribeScreen(exhibit.id, cb),
    () => getScreenTexture(exhibit.id),
    () => null
  );
}
