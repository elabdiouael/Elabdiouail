'use client';

import { useState } from 'react';
import { buzz } from '@/portfolio2d/feel/haptics';
import { useStarStore } from '@/store/useStarStore';
import styles from './LostStar.module.css';

const SPARKS = Array.from({ length: 8 }, (_, i) => i);
const TILE = 'M0-22 6.4-15.6H15.6V-6.4L22 0 15.6 6.4V15.6H6.4L0 22-6.4 15.6H-15.6V6.4L-22 0-15.6-6.4V-15.6H-6.4Z';

/** One of the lost stars hiding on a page: a small tile that glints now and then. Press it and it is yours. */
export function LostStar({ id, className = '' }) {
  const [taken, setTaken] = useState(false);
  const loaded = useStarStore((s) => s.loaded);
  const found = useStarStore((s) => s.found.includes(id));
  if (!loaded || (found && !taken)) return null;

  const take = () => {
    if (!useStarStore.getState().find(id)) return;
    setTaken(true);
    buzz('open');
  };

  return (
    <button type="button" className={`${styles.star} ${className}`} data-lost-star={id} data-taken={(taken && found) || undefined} onClick={take} onAnimationEnd={(e) => e.target === e.currentTarget && setTaken(false)} aria-label="A lost star. Take it" data-cursor="Take it">
      <svg viewBox="-24 -24 48 48" width="26" height="26" aria-hidden="true"><path d={TILE} /></svg>
      {taken && SPARKS.map((i) => <i key={i} style={{ '--a': `${i * 45}deg` }} aria-hidden="true" />)}
    </button>
  );
}
