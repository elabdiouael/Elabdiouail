'use client';

import { useEffect, useRef, useState } from 'react';
import { DONT_PRESS } from '@/data/chapterContent';
import { setStageChaos } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { ArrowRightIcon } from '@/portfolio2d/components/brand/icons';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const CHAOS_MS = 1700;

/** Bottom-right: the button you should not press (explodes the shards) and "Write to me". */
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
    <div className={`${styles.corner} ${styles.br}`}>
      <button type="button" className={styles.dont} onClick={press} data-cursor="DON'T" data-pressed={presses > 0}>
        <span className={styles.dontDot} aria-hidden="true" />
        <span key={label} className={styles.dontLabel}>{label}</span>
      </button>
      <button type="button" className={styles.write} onClick={() => scrollToTarget('#contact')} data-cursor="WRITE">
        Write to me <ArrowRightIcon size={16} />
      </button>
    </div>
  );
}
