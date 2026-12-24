'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { presetScale, QUALITY_CONFIG } from '@/config/quality.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { renderScale } from '@/lib/renderScale';
import { useGameStore } from '@/store/useGameStore';
import { createFrameRateKeeper } from './frameRateKeeper';

/**
 * Dynamic resolution. With the film pipeline the canvas keeps its sharpness and only the
 * museum behind it is drawn smaller (renderScale); Lite moves the canvas's pixel ratio.
 * When even the lowest resolution is too slow, the preset steps down one tier for this
 * session (Ultra → High → Performance → Lite). `canvasDpr` = pixel ratio of the canvas.
 */
export function AutoQuality({ canvasDpr }) {
  const setDpr = useThree((s) => s.setDpr);
  const size = useThree((s) => s.size);
  const preset = useQualityPreset();
  const keeper = useRef(null);

  useEffect(() => {
    const cfg = { ...QUALITY_CONFIG.auto, ...preset.auto };
    setDpr(canvasDpr);
    if (!preset.composer) {
      keeper.current = createFrameRateKeeper({ ...cfg, max: canvasDpr, min: Math.min(canvasDpr, cfg.minDpr), start: canvasDpr, apply: setDpr });
      return;
    }
    const max = presetScale(preset, size.width * size.height * canvasDpr ** 2);
    const start = max * (cfg.enabled ? QUALITY_CONFIG.startScale[getDeviceProfile().power] : 1);
    keeper.current = createFrameRateKeeper({ ...cfg, max, min: Math.min(max, cfg.minScale), start, apply: (value) => { renderScale.value = value; } });
  }, [preset, canvasDpr, size, setDpr]);

  useFrame((_, delta) => {
    if (!useGameStore.getState().sceneReady) return;
    if (keeper.current?.frame(delta) === 'too slow') useGameStore.getState().stepQualityDown();
  });

  return null;
}
