'use client';

import { useId } from 'react';
import styles from './QualityToggle.module.css';

/** One line of the menu: a label and a row of choices, one of them on. `options` = [[value, label]]. */
export function Segmented({ label, options, value, onPick, compact = false }) {
  const id = useId();
  return (
    <div className={compact ? `${styles.wrap} ${styles.compact}` : styles.wrap}>
      <span className={styles.label} id={id}>{label}</span>
      <div className={styles.segmented} role="radiogroup" aria-labelledby={id}>
        {options.map(([key, text]) => (
          <button key={String(key)} type="button" role="radio" aria-checked={value === key}
            className={value === key ? `${styles.option} ${styles.active}` : styles.option} onClick={() => onPick(key)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
