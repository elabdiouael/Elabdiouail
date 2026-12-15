'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs a 0 → 1 progress over `ms` on requestAnimationFrame; start() restarts
 * it. Returns { t, running, start }. Instant under reduced motion.
 */
export function useTicker(ms) {
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const start = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    setRunning(true);
    const step = (now) => {
      const p = reduce ? 1 : Math.min(1, (now - t0) / ms);
      setT(p);
      if (p < 1) raf.current = requestAnimationFrame(step);
      else setRunning(false);
    };
    raf.current = requestAnimationFrame(step);
  }, [ms]);

  return { t, running, start };
}
