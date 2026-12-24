'use client';

import { useText } from '@/hooks/useText';
import { useBootStore } from '@/store/useBootStore';
import { bootShare } from './bootProgress';
import styles from './LoadingProgress.module.css';

/** The real progress of the museum starting, as one large number and what is being done. */
export function LoadingProgress({ ready }) {
  const { start } = useText();
  const percent = useBootStore((s) => Math.round(bootShare(s) * 100));
  const stage = useBootStore((s) => s.stage);

  return (
    <div className={ready ? `${styles.progress} ${styles.ready}` : styles.progress}>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={start.progress} className={styles.number}>
        {percent}<span className={styles.unit}>%</span>
      </div>
      <p className={styles.label} aria-live="polite">{start.stages[stage]}</p>
    </div>
  );
}
