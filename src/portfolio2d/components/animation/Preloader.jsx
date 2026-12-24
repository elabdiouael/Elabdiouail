'use client';

import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { DoorLeaves } from '@/portfolio2d/components/animation/DoorLeaves';
import { BoardingCard } from '@/portfolio2d/components/boarding/BoardingCard';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { useFeelStore } from '@/portfolio2d/feel/feelStore';
import { finePointer, motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import styles from '@/portfolio2d/components/animation/Preloader.module.css';

const { intro, arrival } = PORTFOLIO2D_CONFIG;
/** The tiles stay laid when the page is set up anew behind the closed door (motion switched on there). */
let laid = false;

/** The leaves swing away while the ship races in to the first world; with less motion the door just fades. */
function openDoor(root, onDone) {
  const moving = motionAllowed();
  const line = gsap.timeline().to(root.querySelector('[data-plate]'), { autoAlpha: 0, duration: 0.25 });
  if (moving) {
    line.to(root.querySelector('[data-leaf="left"]'), { rotationY: 104, duration: intro.openSeconds, ease: 'power3.inOut' }, 0.1)
      .to(root.querySelector('[data-leaf="right"]'), { rotationY: -104, duration: intro.openSeconds, ease: 'power3.inOut' }, 0.1);
  } else line.to(root, { autoAlpha: 0, duration: 0.4 }, 0.1);
  line.to(stageState, { approach: 0, duration: moving ? arrival.seconds : 0, ease: 'power4.out' }, moving ? intro.openSeconds * 0.42 : 0.1)
    .call(onDone, null, moving ? intro.openSeconds * 0.8 : 0.2)
    .set(root, { autoAlpha: 0 }, moving ? intro.openSeconds + 0.15 : 0.6);
  return line;
}

/**
 * The entrance: a zellige door whose tiles are laid while the voyage draws its first frame (or up to a
 * hard cap). A computer opens it by itself; a phone, the first time, asks what it may use (BoardingCard)
 * and the visitor opens it. Shorter on repeat visits in the same session.
 */
export function Preloader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);
  const [step, setStep] = useState('loading'); // then 'waiting' for the visitor (phones), then 'open'
  const waiting = step === 'waiting';

  useEffect(() => {
    const seen = window.sessionStorage.getItem(intro.sessionKey) === '1';
    window.sessionStorage.setItem(intro.sessionKey, '1');
    const minMs = !motionAllowed() ? 0 : seen ? intro.repeatMinMs : intro.minMs;
    const start = performance.now();
    const state = { v: laid ? 92 : 0 };
    let raf = 0;
    let listening = null;
    let opening = null;
    useFeelStore.getState().hydrate();

    const show = () => {
      root.current?.style.setProperty('--loaded', state.v / 100);
      if (count.current) count.current.textContent = Math.round(state.v);
    };
    const open = () => {
      setStep('open');
      opening = openDoor(root.current, onDone);
    };
    const loaded = () => {
      laid = true;
      if (finePointer() || useFeelStore.getState().answered) {
        open();
        return;
      }
      setStep('waiting');
      listening = useFeelStore.subscribe((s) => {
        if (!s.answered) return;
        listening();
        open();
      });
    };
    const tick = () => {
      const elapsed = performance.now() - start;
      const goal = stageState.ready ? 92 : Math.min(80, (elapsed / intro.maxMs) * 100);
      state.v += (goal - state.v) * 0.08;
      show();
      if ((stageState.ready && elapsed >= minMs) || elapsed >= intro.maxMs) gsap.to(state, { v: 100, duration: 0.35, ease: 'power2.out', onUpdate: show, onComplete: loaded });
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      gsap.killTweensOf(state);
      listening?.();
      opening?.kill();
    };
  }, [onDone]);

  return (
    <div ref={root} className={styles.root} data-waiting={waiting || undefined} aria-hidden={!waiting}>
      <DoorLeaves />
      <div className={styles.plate} data-plate>
        <p className={styles.name}>{PROFILE.name}</p>
        {step === 'loading' && <p className={styles.count}><span ref={count}>0</span>%</p>}
      </div>
      {waiting && <BoardingCard />}
    </div>
  );
}
