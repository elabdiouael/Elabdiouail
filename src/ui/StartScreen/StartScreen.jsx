'use client';

import { useEffect, useRef, useState } from 'react';
import { ZELLIGE } from '@/config/zellige.config';
import { useText } from '@/hooks/useText';
import { useGameStore } from '@/store/useGameStore';
import { ZelligeDoors } from '@/ui/Loading/ZelligeDoors';
import { Plaque } from './Plaque';
import styles from './StartScreen.module.css';

/**
 * Entrance of the museum: a zellige wall that builds itself while everything loads, with
 * the plaque (name, progress, doors) in the middle. Entering slides the wall open.
 */
export function StartScreen({ isTouch }) {
  const { start } = useText();
  const waiting = useGameStore((s) => s.phase === 'start' && !s.isClassicView);
  const [gone, setGone] = useState(!waiting);
  const plaque = useRef(null);

  useEffect(() => {
    if (waiting) return undefined;
    const timer = setTimeout(() => setGone(true), ZELLIGE.wall.openMs);
    return () => clearTimeout(timer);
  }, [waiting]);

  if (gone) return null;
  return (
    <section className={waiting ? styles.entrance : `${styles.entrance} ${styles.opening}`} aria-label={start.enter} id="start-screen" inert={!waiting}>
      <ZelligeDoors open={!waiting} holeRef={plaque} />
      <Plaque ref={plaque} isTouch={isTouch} />
    </section>
  );
}
