'use client';

import { useEffect, useState } from 'react';
import { DONT_PRESS } from '@/data/chapterContent';
import { SoundButton } from '@/portfolio2d/components/hud/SoundButton';
import { burstWorld, mendWorld } from '@/portfolio2d/feel/burst';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

/** The end of the bar: sound, the button you should not press (it breaks the world apart) and "Write to me". */
export function DontPress() {
  const [presses, setPresses] = useState(0);
  useEffect(() => mendWorld, []);

  const press = () => {
    setPresses((n) => n + 1);
    burstWorld();
  };

  const label = DONT_PRESS[Math.min(presses, DONT_PRESS.length - 1)];
  return (
    <div className={styles.right}>
      <SoundButton />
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
