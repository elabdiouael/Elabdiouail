'use client';

import { useText } from '@/hooks/useText';
import { restartLite } from '@/lib/recovery';
import { useGameStore } from '@/store/useGameStore';
import styles from './Plaque.module.css';

/** Shown when the museum takes too long on this machine or connection. */
export function SlowBootHelp() {
  const { start } = useText();
  const lite = useGameStore((s) => s.quality === 'lite');
  return (
    <div className={styles.slow} role="status">
      <p>{lite ? start.stuck : start.slow}</p>
      <button type="button" className={styles.tour} onClick={restartLite}>{lite ? start.again : start.lighter}</button>
    </div>
  );
}
