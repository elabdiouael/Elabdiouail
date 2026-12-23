'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { useGameStore } from '@/store/useGameStore';

const reset = (dpr) => ({ dpr, ceiling: dpr, time: 0, frames: 0, good: 0, bad: 0, stalls: 0 });

/**
 * Dynamic resolution: measures the frame rate over short windows and moves the pixel
 * ratio between the preset's floor and its cap to hold its target. When even the lowest
 * resolution is too slow, the preset steps down one tier (Ultra → High → Performance → Lite).
 * `maxDpr` = cap of the current preset on this display.
 */
export function AutoQuality({ maxDpr }) {
  const setDpr = useThree((s) => s.setDpr);
  const { auto } = useQualityPreset();
  const state = useRef(reset(maxDpr));

  useEffect(() => {
    state.current = reset(maxDpr);
    setDpr(maxDpr);
  }, [maxDpr, setDpr]);

  useFrame((_, delta) => {
    const cfg = { ...QUALITY_CONFIG.auto, ...auto };
    const s = state.current;
    if (!cfg.enabled || !useGameStore.getState().sceneReady) return;
    // Tab switches and loading stalls are not a slow GPU, unless they keep coming.
    s.stalls = delta > cfg.ignoreAbove ? s.stalls + 1 : 0;
    if (s.stalls > 0 && s.stalls < cfg.stallFrames) return;
    s.time += delta;
    s.frames += 1;
    if (s.time < cfg.windowSeconds) return;
    const fps = s.frames / s.time;
    s.time = 0;
    s.frames = 0;
    const floor = Math.min(maxDpr, (getDeviceProfile().isTouch && cfg.minDprTouch) || cfg.minDpr);
    if (fps < cfg.targetFps * cfg.lowRatio) {
      s.good = 0;
      s.bad += 1;
      if (s.bad < cfg.badWindows && fps > cfg.targetFps * cfg.panicRatio) return;
      s.bad = 0;
      if (s.dpr > floor) {
        s.ceiling = s.dpr; // this resolution was too much: do not climb back to it
        s.dpr = Math.max(floor, s.dpr * Math.max(cfg.maxDrop, Math.sqrt(fps / cfg.targetFps)));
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
