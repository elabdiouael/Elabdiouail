'use client';

import { useEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

/**
 * Marks every `[data-reveal]` inside `rootRef` with `data-revealed` the first
 * time it scrolls into view. Children get `--reveal-i` for CSS stagger
 * (masked clip-path + translate reveals live in motion.module.css).
 */
export function useScrollReveal(rootRef, deps = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const items = root.querySelectorAll('[data-reveal]:not([data-revealed])');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute('data-revealed', 'true');
        io.unobserve(e.target);
      });
    }, { threshold: PORTFOLIO2D_CONFIG.motion.revealThreshold });
    items.forEach((el) => {
      el.querySelectorAll('[data-stagger]').forEach((child, i) => child.style.setProperty('--reveal-i', i));
      io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-scan when the caller's content changes
  }, deps);
}
