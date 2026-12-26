'use client';

import { useEffect, useRef } from 'react';
import { LOST_STARS } from '@/data/stars';
import en from '@/data/ui/en';
import { fillIn } from '@/data/ui';
import { chime } from '@/lib/audio/chime';
import { usePortfolio } from '@/portfolio2d/context';
import { hasAllStars, useStarStore } from '@/store/useStarStore';
import { StarList } from '@/ui/Stars/StarList';
import { StarMeter } from '@/ui/Stars/StarMeter';
import styles from './StarHunt.module.css';

const text = en.stars;

/** The hunt on the 2D pages: from the first star on, Zelli's seal waits in the corner and opens the hints. */
export function StarHunt() {
  const { notify } = usePortfolio();
  const { found, open, setOpen, hideAgain } = useStarStore();
  const button = useRef(null);
  const whole = found.length === LOST_STARS.length;

  useEffect(() => {
    useStarStore.getState().load();
    return useStarStore.subscribe((s, prev) => {
      if (!prev.loaded || s.found.length <= prev.found.length) return;
      const last = hasAllStars(s);
      notify(last ? text.done : prev.found.length ? `Another star. ${fillIn(text.count, { n: s.found.length })}.` : 'A lost star! Zelli’s seal had eight of them. The corner tells you where to look.');
      chime(last); // silent while the sound is off
    });
  }, [notify]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);
  useEffect(() => () => useStarStore.getState().setOpen(false), []);

  if (!found.length) return null;
  const count = fillIn(text.count, { n: found.length });
  return (
    <aside className={styles.hunt} aria-label={text.title}>
      {open && (
        <div id="lost-stars" className={styles.card} data-lenis-prevent>
          <h2>{text.title}</h2>
          <p>{whole ? text.done : text.help}</p>
          <StarList found={found} text={text} language="en" />
          {whole && <button type="button" className={styles.again} onClick={hideAgain}>{text.again}</button>}
        </div>
      )}
      <button ref={button} type="button" className={styles.badge} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="lost-stars" data-cursor={open ? 'Close' : 'Hints'}>
        <StarMeter count={found.length} size={34} />
        <span key={found.length}>{count}</span>
      </button>
    </aside>
  );
}
