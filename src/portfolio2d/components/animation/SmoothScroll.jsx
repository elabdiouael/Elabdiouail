'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap, ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { setLenis } from '@/portfolio2d/motion/scrollBus';

const { scroll } = PORTFOLIO2D_CONFIG;

/**
 * Lenis smooth scrolling driven by GSAP's ticker, so ScrollTrigger scrubs,
 * pins and the 3D stage all read the same eased scroll position.
 * In-page `#anchor` links are intercepted and glide there.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!motionAllowed()) return undefined;
    const lenis = new Lenis({ lerp: scroll.lerp, wheelMultiplier: scroll.wheelMultiplier, touchMultiplier: scroll.touchMultiplier, anchors: { offset: -20 } });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
