'use client';

import { MUSEUM_NOTICE } from '@/data/museumNotice';
import { restartLite } from '@/lib/recovery';
import { useBootStore } from '@/store/useBootStore';
import styles from './MuseumNotice.module.css';

/** On the 2D site after the 3D museum gave up: what happened and the way back in. */
export function MuseumNotice({ hasWebGL }) {
  const problem = useBootStore((s) => s.problem);
  const setProblem = useBootStore((s) => s.setProblem);
  const notice = MUSEUM_NOTICE[problem];
  if (!notice) return null;

  return (
    <aside className={styles.notice} role="alert" id="museum-notice">
      <h2 className={styles.title}>{notice.title}</h2>
      <p className={styles.text}>{notice.text}</p>
      <div className={styles.actions}>
        {hasWebGL && <button type="button" className={styles.primary} onClick={restartLite}>Open the lighter version</button>}
        <button type="button" className={styles.secondary} onClick={() => setProblem(null)}>Stay on the 2D portfolio</button>
      </div>
    </aside>
  );
}
