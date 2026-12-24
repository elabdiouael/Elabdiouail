'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import styles from '@/portfolio2d/components/animation/Preloader.module.css';

const { intro, arrival } = PORTFOLIO2D_CONFIG;

/**
 * Opening curtain: a star fills with light while the voyage draws its first frame (or up to a
 * hard cap), then the ship races in to the first world and `onDone` lays the headline. Shorter
 * on repeat visits in the same session.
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

    const show = () => {
      root.current?.style.setProperty('--loaded', state.v / 100);
      if (count.current) count.current.textContent = Math.round(state.v);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      const { current: curtain } = root;
      gsap.timeline()
        .to(state, { v: 100, duration: 0.35, ease: 'power2.out', onUpdate: show })
        .to(curtain, { autoAlpha: 0, duration: 0.7, ease: 'power2.inOut' })
        .to(stageState, { approach: 0, duration: motionAllowed() ? arrival.seconds : 0, ease: 'power4.out' }, '<')
        .call(onDone, null, '<0.5');
    };

    const tick = () => {
      const elapsed = performance.now() - start;
      const goal = stageState.ready ? 92 : Math.min(80, (elapsed / intro.maxMs) * 100);
      state.v += (goal - state.v) * 0.08;
      show();
      if ((stageState.ready && elapsed >= minMs) || elapsed >= intro.maxMs) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div ref={root} className={styles.root} aria-hidden="true">
      <span className={styles.star} />
      <p className={styles.name}>{PROFILE.name}</p>
      <p className={styles.count}><span ref={count}>0</span>%</p>
    </div>
  );
}
