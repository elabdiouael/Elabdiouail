'use client';

import { useEffect, useRef, useState } from 'react';
import { DONT_PRESS } from '@/data/chapterContent';
import { setStageChaos } from '@/portfolio2d/components/voyage/stageState';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const CHAOS_MS = 1700;

/** The button you should not press (it breaks the world apart) and "Write to me". */
export function DontPress() {
  const [presses, setPresses] = useState(0);
  const timer = useRef(0);

  useEffect(() => () => {
    clearTimeout(timer.current);
    setStageChaos(0);
  }, []);

  const press = () => {
    setPresses((n) => n + 1);
    setStageChaos(1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStageChaos(0), CHAOS_MS);
  };

  const label = DONT_PRESS[Math.min(presses, DONT_PRESS.length - 1)];
  return (
    <div className={styles.right}>
      <button type="button" className={styles.dont} onClick={press} aria-label={label}>
        <span className={styles.dontDot} aria-hidden="true" />
        <span key={label} className={styles.dontLabel}>{label}</span>
      </button>
      <button type="button" className={styles.write} data-bloom onClick={() => scrollToTarget('#contact')} data-cursor="Write">
        Write to me
      </button>
    </div>
  );
}
