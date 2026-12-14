'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { KhatamStar } from '@/portfolio2d/components/brand/zellige/KhatamStar';
import { gsap } from '@/portfolio2d/motion/gsap';
import styles from '@/portfolio2d/components/animation/Preloader.module.css';

const { intro } = PORTFOLIO2D_CONFIG;

/**
 * Opening curtain: a 000 → 100 counter that waits for the 3D stage's first
 * frame (or a hard cap), then the panels split upward and `onDone` starts
 * the hero choreography. Shorter on repeat visits in the same session.
 */
export function Preloader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useEffect(() => {
    const seen = window.sessionStorage.getItem(intro.sessionKey) === '1';
    window.sessionStorage.setItem(intro.sessionKey, '1');
    const minMs = !motionAllowed() ? 0 : seen ? intro.repeatMinMs : intro.minMs;
    const start = performance.now();
    const state = { v: 0 };
    let raf = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const tl = gsap.timeline({ onComplete: onDone });
      tl.to(state, { v: 100, duration: 0.4, ease: 'power2.out', onUpdate: () => (count.current.textContent = String(Math.round(state.v)).padStart(3, '0')) })
        .to(`.${styles.meta}`, { autoAlpha: 0, y: -20, duration: 0.5 }, '+=0.05')
        .to(`.${styles.panel}`, { yPercent: -100, duration: 1.05, ease: 'expo.inOut', stagger: 0.07 }, '<')
        .set(root.current, { display: 'none' });
    };

    const tick = () => {
      const elapsed = performance.now() - start;
      const goal = stageState.ready ? 92 : Math.min(80, (elapsed / intro.maxMs) * 100);
      state.v += (goal - state.v) * 0.08;
      count.current.textContent = String(Math.round(state.v)).padStart(3, '0');
      if ((stageState.ready && elapsed >= minMs) || elapsed >= intro.maxMs) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div ref={root} className={styles.root} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => <span key={i} className={styles.panel} style={{ '--i': i }} />)}
      <div className={styles.meta}>
        <span className={styles.star}><KhatamStar size={56} /></span>
        <span className={styles.name}>{PROFILE.name}</span>
        <span ref={count} className={styles.count}>000</span>
      </div>
    </div>
  );
}
