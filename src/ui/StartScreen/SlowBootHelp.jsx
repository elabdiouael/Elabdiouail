'use client';

import { restartLite } from '@/lib/recovery';
import { useGameStore } from '@/store/useGameStore';
import styles from './Plaque.module.css';

/** Shown when the museum takes too long on this machine or connection. */
export function SlowBootHelp() {
  const lite = useGameStore((s) => s.quality === 'lite');
  return (
    <div className={styles.slow} role="status">
      <p>{lite ? 'This is taking longer than usual. Something may have got stuck on the way.' : 'This is taking longer than usual. A lighter version opens faster.'}</p>
      <button type="button" className={styles.tour} onClick={restartLite}>{lite ? 'Load it again' : 'Load the lighter version'}</button>
    </div>
  );
}
