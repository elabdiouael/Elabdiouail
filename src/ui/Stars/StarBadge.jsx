'use client';

import { fillIn } from '@/data/ui';
import { useText } from '@/hooks/useText';
import { useGameStore } from '@/store/useGameStore';
import { useStarStore } from '@/store/useStarStore';
import { StarMeter } from './StarMeter';
import styles from './StarBadge.module.css';

export function openStarCard() {
  useStarStore.getState().setOpen(true);
  useGameStore.getState().pause();
}

/** The ring of stars in the corner of the museum, from the first star on. Click or O for the hints. */
export function StarBadge() {
  const { stars } = useText();
  const count = useStarStore((s) => s.found.length);
  const exploring = useGameStore((s) => s.phase === 'explore' && !s.isClassicView);
  if (!exploring || !count) return null;
  const label = fillIn(stars.count, { n: count });
  return (
    <button type="button" id="btn-hud-stars" className={styles.badge} onClick={openStarCard} aria-label={`${stars.open}: ${label}`} title={stars.open}>
      <StarMeter count={count} />
      <span key={count} className={styles.count}>{label}</span>
      <kbd className={styles.kbd}>O</kbd>
    </button>
  );
}
