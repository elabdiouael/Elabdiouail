'use client';

import { useState } from 'react';
import { ArrowRightIcon, PlusIcon } from '../components/icons';
import { usePortfolio } from '../context';
import ui from './section.module.css';
import styles from './TimelineSection.module.css';

/** One expandable career / education card hung on the spine by a zellige diamond node. */
export function TimelineEntry({ entry, index }) {
  const [open, setOpen] = useState(index === 0);
  const { goTo3D } = usePortfolio();
  const panelId = `${entry.id}-details`;
  return (
    <li id={entry.id} className={styles.entry} data-stagger style={{ '--reveal-i': index }} data-kind={entry.kind}>
      <span className={styles.node} aria-hidden="true" />
      <article className={`${ui.card} ${styles.card}`} data-open={open || undefined}>
        <button type="button" className={styles.summary} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <span className={styles.period}>{entry.period}<span className={styles.kind}>{entry.kind}</span></span>
          <span className={styles.role}>{entry.role}</span>
          <span className={styles.org}>{entry.org}</span>
          <span className={styles.toggle} aria-hidden="true"><PlusIcon /></span>
        </button>
        <div id={panelId} className={styles.details} hidden={!open}>
          <ul className={styles.highlights}>
            {entry.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <div className={styles.footer}>
            <ul className={styles.stack} aria-label="Stack">
              {entry.stack.map((s) => <li key={s} className={ui.chip}>{s}</li>)}
            </ul>
            <button type="button" className={styles.teleport} onClick={() => goTo3D(entry.id)} data-cursor="TELEPORT">
              See plaque in 3D <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
