'use client';

import { useEffect } from 'react';

/**
 * Writes `--progress` (0→1) on the element as it scrolls through the viewport
 * (0 when its top reaches the viewport's middle, 1 when its bottom does).
 * One passive scroll listener, coalesced into a single RAF.
 */
export function useScrollProgress(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const flush = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      const p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
      el.style.setProperty('--progress', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(flush);
    };
    flush();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);
}
