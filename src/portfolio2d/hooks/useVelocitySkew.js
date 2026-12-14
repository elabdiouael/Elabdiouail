'use client';

import { useEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from './useMotionPrefs';

const { track } = PORTFOLIO2D_CONFIG;

/**
 * Horizontal cinema track inertia: writes `--skew` (deg) from the scroll
 * velocity of a horizontal scroller and eases it back to 0 in RAF.
 */
export function useVelocitySkew(ref, enabled) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !motionAllowed()) return undefined;
    let last = el.scrollLeft;
    let skew = 0;
    let raf = 0;
    const tick = () => {
      const v = el.scrollLeft - last;
      last = el.scrollLeft;
      const target = Math.max(-track.maxSkewDeg, Math.min(track.maxSkewDeg, v * track.skewPerPx));
      skew += (target - skew) * track.skewDamp;
      el.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      raf = Math.abs(skew) > 0.01 || v !== 0 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
    };
  }, [ref, enabled]);
}
