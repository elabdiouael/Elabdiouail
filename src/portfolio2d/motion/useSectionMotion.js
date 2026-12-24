'use client';

import { useLayoutEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap, ScrollTrigger } from '@/portfolio2d/motion/gsap';

const { arrival, chapterFlight: F } = PORTFOLIO2D_CONFIG;

/** Lays the tiles a headline is written with: from bare points to full tiles (see .title). */
export const layTiles = (el, vars) => gsap.fromTo(el, { '--p2-lay': 0 }, { '--p2-lay': 1, duration: arrival.laySeconds, ease: 'power2.inOut', ...vars });

/**
 * Motion of a chapter (scoped GSAP context, reverted on unmount), tied to the walk behind it. Only opacity
 * and transforms move, so everything stays within reach of the keyboard and of screen readers:
 *   data-flight        arrives from ahead and leaves past the visitor ("in", "out" = one way only)
 *   data-unfold        a panel that opens like a lid, hinged at its top, as it comes up
 *   data-deal          a list dealt out, one item after the other
 *   data-lay           a headline laid tile by tile, once, when it arrives
 */
export function useSectionMotion(ref) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-lay]').forEach((el) => layTiles(el, { scrollTrigger: { trigger: el, start: 'top 80%', once: true } }));
      root.querySelectorAll('[data-unfold]').forEach((el) => gsap.fromTo(el, { rotationX: F.unfold.from, y: F.unfold.lift, transformPerspective: 1100, transformOrigin: '50% 0%' }, { rotationX: 0, y: 0, ease: 'power1.out', scrollTrigger: { trigger: el.parentElement, start: F.unfold.at[0], end: F.unfold.at[1], scrub: true } }));
      root.querySelectorAll('[data-deal]').forEach((el) => gsap.fromTo(el.children, { opacity: 0, y: F.deal.lift, rotation: F.deal.turn, scale: 0.8 }, { opacity: 1, y: 0, rotation: 0, scale: 1, ease: 'back.out(1.6)', stagger: 0.18, scrollTrigger: { trigger: el, start: F.deal.at[0], end: F.deal.at[1], scrub: true } }));
      root.querySelectorAll('[data-flight]').forEach((el) => {
        const { flight } = el.dataset; // '' = both ways
        const trigger = flight === 'in' ? el.parentElement : root;
        if (flight !== 'out') gsap.fromTo(el, { scale: F.from, opacity: 0, transformOrigin: '50% 0%' }, { scale: 1, opacity: 1, ease: 'power1.out', scrollTrigger: { trigger, start: F.enter[0], end: F.enter[1], scrub: true } });
        if (flight === 'in') return;
        gsap.fromTo(el, { scale: 1, opacity: 1, transformOrigin: '50% 100%' }, { scale: F.to, opacity: 0, ease: 'power1.in', immediateRender: false, scrollTrigger: { trigger, start: F.leave[0], end: F.leave[1], scrub: true } });
      });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ref]);
}
