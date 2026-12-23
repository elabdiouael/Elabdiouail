'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { requestViewTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';

/** Frames rendered after a jump: enough for eye adaptation and room probes to settle. */
const SETTLE_FRAMES = 14;
const IDLE_AFTER = 4;

/**
 * Screenshot mode (`?snap`): stops the render loop once the scene has settled, and
 * exposes `window.__galleryView(name)` to jump between the QA view presets of
 * player.config without reloading (resolves when the new view is on screen).
 */
export function SnapController() {
  const get = useThree((s) => s.get);
  const left = useRef(IDLE_AFTER);
  const done = useRef(null);

  useEffect(() => {
    window.__galleryView = (name) => new Promise((resolve) => {
      requestViewTeleport(name);
      left.current = SETTLE_FRAMES;
      done.current = resolve;
      get().setFrameloop('always');
    });
    return () => { delete window.__galleryView; };
  }, [get]);

  useFrame(() => {
    if (!useGameStore.getState().sceneReady && !done.current) return;
    left.current -= 1;
    if (left.current !== 0) return;
    get().setFrameloop('demand');
    done.current?.();
    done.current = null;
  });
  return null;
}
