'use client';

import { useRef } from 'react';
import { PerformanceMonitor } from '@react-three/drei';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';

/**
 * Keeps the frame rate up on weaker GPUs: first lowers the pixel ratio, then,
 * if FPS keeps sagging, steps the preset down (Ultra → High → Performance).
 * `onDegrade(bool)` toggles the DPR fallback owned by the Canvas.
 */
export function AutoQuality({ onDegrade }) {
  const cfg = QUALITY_CONFIG.auto;
  const declines = useRef(0);
  const lastStep = useRef(0);

  const handleDecline = () => {
    onDegrade(true);
    if (!cfg.enabled) return;
    declines.current += 1;
    const now = performance.now();
    if (declines.current <= cfg.stepAfterDeclines || now - lastStep.current < cfg.cooldownMs) return;
    if (useGameStore.getState().stepQualityDown()) {
      lastStep.current = now;
      declines.current = 0;
    }
  };

  return (
    <PerformanceMonitor
      ms={cfg.monitorMs}
      iterations={cfg.iterations}
      onIncline={() => onDegrade(false)}
      onDecline={handleDecline}
    />
  );
}
