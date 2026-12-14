'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { gsap } from '@/portfolio2d/motion/gsap';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/chart/LevelGauge.module.css';

const { gauge } = PORTFOLIO2D_CONFIG.level;
const R = 42;
const ARC = (gauge.sweepDeg / 360) * 2 * Math.PI * R;

/** 270° arc gauge whose fill and number count up when it scrolls into view. */
export function LevelGauge({ value, accent, size = 104, label }) {
  const root = useRef(null);
  const arc = useRef(null);
  const num = useRef(null);

  useLayoutEffect(() => {
    const done = ARC * (1 - value / 100);
    if (!motionAllowed()) {
      arc.current.style.strokeDashoffset = done;
      num.current.textContent = value;
      return undefined;
    }
    const o = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(arc.current, { strokeDashoffset: ARC }, { strokeDashoffset: done, duration: gauge.fillSec, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 92%', once: true } });
      gsap.to(o, { v: value, duration: gauge.fillSec, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 92%', once: true }, onUpdate: () => { num.current.textContent = Math.round(o.v); } });
    }, root);
    return () => ctx.revert();
  }, [value]);

  const rotate = 90 + (360 - gauge.sweepDeg) / 2;
  return (
    <div ref={root} className={styles.gauge} style={{ '--accent': accent, width: size, height: size }} role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={label}>
      <svg viewBox="0 0 100 100">
        <circle className={styles.track} cx="50" cy="50" r={R} strokeDasharray={`${ARC} 999`} transform={`rotate(${rotate} 50 50)`} />
        <circle ref={arc} className={styles.fill} cx="50" cy="50" r={R} strokeDasharray={`${ARC} 999`} strokeDashoffset={ARC} transform={`rotate(${rotate} 50 50)`} />
      </svg>
      <span className={styles.value}><span ref={num}>0</span><small>%</small></span>
    </div>
  );
}
