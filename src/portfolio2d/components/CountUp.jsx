'use client';

import { useEffect, useRef } from 'react';
import { motionAllowed } from '../hooks/useMotionPrefs';

/** Counts from 0 to `value` once it scrolls into view (DOM text only). */
export function CountUp({ value, suffix = '', durationMs = 1400 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!motionAllowed()) return undefined;
    el.textContent = `0${suffix}`;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / durationMs);
        el.textContent = `${Math.round(value * (1 - (1 - t) ** 4))}${suffix}`;
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, suffix, durationMs]);
  return <span ref={ref}>{`${value}${suffix}`}</span>;
}
