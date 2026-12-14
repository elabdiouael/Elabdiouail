'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { archHoleClip } from '@/portfolio2d/components/brand/zellige/geometry';
import { KhatamStar } from '@/portfolio2d/components/brand/zellige/KhatamStar';
import styles from '@/portfolio2d/components/animation/ArchIris.module.css';

const OPEN = 2.6;
const { wipeMs } = PORTFOLIO2D_CONFIG.motion;

/**
 * Full-screen travertine veil with a qaws-shaped hole. `direction="open"`
 * grows the arch until the page shows through; `"close"` shrinks it to
 * nothing (2D → 3D portal). Calls `onDone` when the wipe ends.
 */
export function ArchIris({ direction = 'open', delayMs = 0, onDone, star = true }) {
  const from = direction === 'open' ? 0 : OPEN;
  const to = direction === 'open' ? OPEN : 0;
  const [scale, setScale] = useState(from);

  useEffect(() => {
    const start = setTimeout(() => setScale(to), delayMs + 30);
    const end = setTimeout(() => onDone?.(), delayMs + wipeMs + 60);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, [to, delayMs, onDone]);

  return (
    <div
      className={styles.veil}
      style={{ clipPath: archHoleClip(scale), transitionDuration: `${wipeMs}ms` }}
      aria-hidden="true"
    >
      {star && <KhatamStar size={120} draw className={styles.star} />}
    </div>
  );
}
