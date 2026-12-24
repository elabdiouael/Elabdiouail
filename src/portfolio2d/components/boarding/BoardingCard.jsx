'use client';

import { useEffect, useId, useRef } from 'react';
import { BOARDING } from '@/data/chapterContent';
import { useBoarding } from '@/portfolio2d/components/boarding/useBoarding';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/components/boarding/BoardingCard.module.css';

/** What the phone may use, one switch each, and the button that opens the door. `again` = asked for from the foot of the page. */
export function BoardingCard({ again = false }) {
  const card = useRef(null);
  const title = useId();
  const { offers, picks, flip, asksFirst, accept, decline } = useBoarding();
  useEffect(() => card.current.focus({ preventScroll: true }), []);

  return (
    <div ref={card} className={styles.card} role="dialog" aria-modal="true" aria-labelledby={title} tabIndex={-1} data-no-shock>
      <div className={styles.head}>
        <h2 id={title} className={styles.title}>{BOARDING.title}</h2>
        {asksFirst && <p className={styles.hint}>{BOARDING.asksFirst}</p>}
      </div>
      <ul className={styles.offers}>
        {offers.map((name) => (
          <li key={name}>
            <button type="button" role="switch" aria-checked={picks[name]} className={styles.offer} onClick={() => flip(name)}>
              <span className={styles.words}>
                <strong>{BOARDING.offers[name].label}</strong>
                <span>{BOARDING.offers[name].line}</span>
              </span>
              <span className={styles.switch} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <button type="button" className={`${ui.btn} ${styles.open}`} onClick={accept}>{again ? BOARDING.save : BOARDING.open}</button>
        {!again && <button type="button" className={styles.without} onClick={decline}>{BOARDING.without}</button>}
      </div>
    </div>
  );
}
