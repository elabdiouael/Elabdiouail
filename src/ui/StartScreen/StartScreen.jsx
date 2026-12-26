'use client';

import { useEffect, useState } from 'react';
import { STRATA } from '@/config/strata.config';
import { useText } from '@/hooks/useText';
import { useGameStore } from '@/store/useGameStore';
import { StrataDoors } from '@/ui/Loading/StrataDoors';
import { Plaque } from './Plaque';
import styles from './StartScreen.module.css';

/**
 * Entrance of the museum: a wall of earth that rises while everything loads, with
 * the plaque (name, progress, doors) in the middle. Entering slides the wall open.
 */
export function StartScreen({ isTouch }) {
  const { start } = useText();
  const waiting = useGameStore((s) => s.phase === 'start' && !s.isClassicView);
  const [gone, setGone] = useState(!waiting);

  useEffect(() => {
    if (waiting) return undefined;
    const timer = setTimeout(() => setGone(true), STRATA.museum.openMs);
    return () => clearTimeout(timer);
  }, [waiting]);

  if (gone) return null;
  return (
    <section className={waiting ? styles.entrance : `${styles.entrance} ${styles.opening}`} aria-label={start.enter} id="start-screen" inert={!waiting}>
      <StrataDoors open={!waiting} />
      <Plaque isTouch={isTouch} />
    </section>
  );
}
