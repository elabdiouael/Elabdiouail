'use client';

import { useEffect } from 'react';
import { FEEL } from '@/config/feel.config';
import { burstWorld } from '@/portfolio2d/feel/burst';

const { force, jolts, withinMs, restMs } = FEEL.shake;

/** While `on`, shaking the phone breaks the world apart. */
export function useShake(on) {
  useEffect(() => {
    if (!on) return undefined;
    let last = null;
    let times = [];
    let quietUntil = 0;
    const feel = ({ accelerationIncludingGravity: a }) => {
      if (!a || a.x === null) return;
      const jolt = last ? Math.hypot(a.x - last.x, a.y - last.y, a.z - last.z) : 0;
      last = { x: a.x, y: a.y, z: a.z };
      const now = performance.now();
      if (jolt < force || now < quietUntil) return;
      times = [...times.filter((t) => now - t < withinMs), now];
      if (times.length < jolts) return;
      times = [];
      quietUntil = now + restMs;
      burstWorld();
    };
    window.addEventListener('devicemotion', feel);
    return () => window.removeEventListener('devicemotion', feel);
  }, [on]);
}
