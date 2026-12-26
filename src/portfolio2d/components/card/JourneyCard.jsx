'use client';

import { LostStar } from '@/portfolio2d/components/star/LostStar';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/components/card/JourneyCard.module.css';

/** One career / education milestone on the horizontal journey track. */
export function JourneyCard({ entry, index, total, onTeleport }) {
  return (
    <li id={entry.id} className={styles.card} data-journey-card data-kind={entry.kind}>
      <span className={styles.year} aria-hidden="true">{entry.period.slice(0, 4)}</span>
      {index === 0 && <LostStar id="journey" className={styles.star} />}
      <div className={styles.meta}>
        <span className={styles.kind}>{entry.kind}</span>
        <span className={styles.period}>{entry.period}</span>
        <span className={styles.step}>{index + 1} of {total}</span>
      </div>
      <h3 className={styles.role}>{entry.role}</h3>
      <p className={styles.org}>{entry.org}</p>
      <ul className={styles.highlights}>
        {entry.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <div className={styles.foot}>
        <ul className={styles.stack} aria-label="Stack">
          {entry.stack.map((s) => <li key={s} className={ui.chip}>{s}</li>)}
        </ul>
        <button type="button" className={styles.teleport} onClick={() => onTeleport(entry.id)} data-cursor="See in 3D">
          See the plaque in 3D
        </button>
      </div>
    </li>
  );
}
