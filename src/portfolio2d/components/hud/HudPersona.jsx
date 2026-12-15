'use client';

import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const { personas } = PORTFOLIO2D_CONFIG;
const KEYS = Object.keys(personas);

/** Top-right: which of the three disciplines leads this chapter, as a label + three bars. */
export function HudPersona({ persona }) {
  const lead = personas[persona];
  return (
    <div className={`${styles.corner} ${styles.tr}`}>
      <div className={styles.persona} aria-live="polite">
        <span className={styles.personaLabel}>{lead ? lead.label : 'All three minds'}</span>
        <span className={styles.personaNote}>{lead ? lead.note : 'architect · artisan · analyst'}</span>
      </div>
      <div className={styles.bars} aria-hidden="true">
        {KEYS.map((k) => (
          <span key={k} className={styles.bar} data-on={!lead || k === persona} style={{ '--bar': personas[k].color }} />
        ))}
      </div>
    </div>
  );
}
