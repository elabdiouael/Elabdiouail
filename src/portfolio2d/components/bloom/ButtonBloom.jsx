'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { perimeter } from '@/portfolio2d/components/bloom/perimeter';
import { setStageHint } from '@/portfolio2d/components/voyage/stageState';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import styles from '@/portfolio2d/components/bloom/ButtonBloom.module.css';

const { bloom } = PORTFOLIO2D_CONFIG.hover;

/**
 * Point at a button marked `data-bloom` (or reach it with the keyboard) and a frame of light bars
 * opens around it, while the next gate gathers in the sky behind. Under a finger the bars burst away.
 */
export function ButtonBloom() {
  const layer = useRef(null);

  useEffect(() => {
    if (!motionAllowed()) return undefined;
    const bars = [...layer.current.children];
    let button = null;

    const follow = () => {
      if (!button?.isConnected) return close();
      const r = button.getBoundingClientRect();
      return gsap.set(layer.current, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    };
    const open = (el, out, vars) => {
      button = el;
      follow();
      const places = perimeter(el.offsetWidth, el.offsetHeight, bars.length, out);
      gsap.killTweensOf(bars);
      gsap.fromTo(bars, { x: (i) => places[i][0] * 0.5, y: (i) => places[i][1] * 0.3, scale: 0, rotation: -140, autoAlpha: 1 }, { x: (i) => places[i][0], y: (i) => places[i][1], scale: 1, rotation: (i) => places[i][2], ...vars });
    };
    const close = () => {
      if (!button) return;
      button = null;
      gsap.ticker.remove(follow);
      setStageHint(0);
      gsap.killTweensOf(bars); // a quick click can leave them half open
      gsap.to(bars, { x: (_, el) => gsap.getProperty(el, 'x') * 0.6, y: 0, scale: 0, rotation: 90, duration: 0.3, ease: 'power2.in', stagger: 0.008 });
    };
    const point = (e) => {
      if (e.pointerType === 'touch') return;
      const el = e.target.closest?.('[data-bloom]');
      if (el === button) return;
      close();
      if (!el || (e.type === 'focusin' && !el.matches(':focus-visible'))) return;
      open(el, bloom.out, { duration: 0.7, ease: 'back.out(2.2)', stagger: 0.018 });
      gsap.ticker.add(follow);
      setStageHint(1);
    };
    const tap = (e) => {
      const el = e.pointerType === 'touch' && e.target.closest?.('[data-bloom]');
      if (!el) return;
      open(el, bloom.burst, { duration: 0.75, ease: 'power3.out', autoAlpha: 0, rotation: 160 });
      button = null;
    };

    const events = { pointerover: point, focusin: point, focusout: close, pointerup: tap }; // a finger that scrolls ends in pointercancel instead
    Object.entries(events).forEach(([name, run]) => document.addEventListener(name, run));
    return () => {
      Object.entries(events).forEach(([name, run]) => document.removeEventListener(name, run));
      gsap.ticker.remove(follow);
      gsap.killTweensOf(bars);
      setStageHint(0);
    };
  }, []);

  return (
    <div ref={layer} className={styles.layer} aria-hidden="true">
      {Array.from({ length: bloom.count }, (_, i) => <span key={i} className={styles.bar} />)}
    </div>
  );
}
