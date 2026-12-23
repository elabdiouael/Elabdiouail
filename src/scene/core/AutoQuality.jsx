'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';

/**
 * Dynamic resolution: measures the frame rate over short windows and moves the pixel
 * ratio between `minDpr` and the preset's cap to hold `targetFps`. When even the lowest
 * resolution is too slow, the preset steps down one tier (Ultra → High → Performance).
 * `maxDpr` = cap of the current preset on this display.
 */
export function AutoQuality({ maxDpr }) {
  const setDpr = useThree((s) => s.setDpr);
  const state = useRef({ dpr: maxDpr, time: 0, frames: 0, good: 0, bad: 0, ceiling: maxDpr });

  useEffect(() => {
    Object.assign(state.current, { dpr: maxDpr, ceiling: maxDpr, time: 0, frames: 0, good: 0, bad: 0 });
    setDpr(maxDpr);
  }, [maxDpr, setDpr]);

  useFrame((_, delta) => {
    const cfg = QUALITY_CONFIG.auto;
    const s = state.current;
    // Tab switches and loading stalls are not a slow GPU.
    if (!cfg.enabled || !useGameStore.getState().sceneReady || delta > cfg.ignoreAbove) return;
    s.time += delta;
    s.frames += 1;
    if (s.time < cfg.windowSeconds) return;
    const fps = s.frames / s.time;
    s.time = 0;
    s.frames = 0;
    if (fps < cfg.targetFps * cfg.lowRatio) {
      s.good = 0;
      s.bad += 1;
      if (s.bad < cfg.badWindows) return;
      s.bad = 0;
      if (s.dpr > cfg.minDpr) {
        s.ceiling = s.dpr; // this resolution was too much: do not climb back to it
        s.dpr = Math.max(cfg.minDpr, s.dpr * Math.max(cfg.maxDrop, Math.sqrt(fps / cfg.targetFps)));
        setDpr(s.dpr);
      } else {
        useGameStore.getState().stepQualityDown();
      }
      return;
    }
    s.bad = 0;
    s.good += 1;
    const next = Math.min(maxDpr, s.dpr * cfg.climb);
    if (s.good < cfg.goodWindows || s.dpr >= maxDpr || next >= s.ceiling) return;
    s.good = 0;
    s.dpr = next;
    setDpr(next);
  });

  return null;
}
