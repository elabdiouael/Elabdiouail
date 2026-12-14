'use client';

import { useLayoutEffect } from 'react';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap, ScrollTrigger, SplitText } from '@/portfolio2d/motion/gsap';

/**
 * Declarative scroll motion inside a section (scoped GSAP context, reverted
 * on unmount):
 *   data-split="chars|words|lines"  masked split-text rise when it enters
 *   data-fade                        fade + rise (data-fade="0.2" = delay)
 *   data-parallax="-0.25"            scrubbed vertical drift (fraction of its height)
 *   data-scale-in                    scales from 0.86 as it enters (scrubbed)
 */
export function useSectionMotion(ref, deps = []) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-split]').forEach((el) => {
        const type = el.dataset.split || 'words';
        const types = { chars: 'chars,words', words: 'words,lines', lines: 'lines' };
        const split = SplitText.create(el, { type: types[type], mask: type === 'chars' ? 'words' : 'lines' });
        const targets = split[type];
        gsap.from(targets, {
          yPercent: 110,
          rotate: type === 'chars' ? 6 : 2,
          duration: 1.2,
          stagger: type === 'chars' ? 0.018 : 0.04,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
      root.querySelectorAll('[data-fade]').forEach((el) => {
        gsap.from(el, { autoAlpha: 0, y: 48, duration: 1.3, delay: Number(el.dataset.fade) || 0, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      root.querySelectorAll('[data-parallax]').forEach((el) => {
        gsap.to(el, { yPercent: Number(el.dataset.parallax) * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      root.querySelectorAll('[data-scale-in]').forEach((el) => {
        gsap.fromTo(el, { scale: 0.86, autoAlpha: 0.4 }, { scale: 1, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: 0.8 } });
      });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- callers pass explicit deps
  }, deps);
}
