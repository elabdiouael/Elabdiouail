'use client';

import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

/** Model tabs: name + one-line note. */
export function ModelPicker({ models, value, onChange }) {
  return (
    <div className={styles.picker} role="radiogroup" aria-label="Model">
      {models.map((m, i) => (
        <button key={m.id} type="button" role="radio" aria-checked={value === m.id} className={styles.pick} onClick={() => onChange(m.id)}>
          <span className={styles.pickIndex}>{String(i + 1).padStart(2, '0')}</span>
          <span className={styles.pickName}>{m.label}</span>
          <span className={styles.pickNote}>{m.note}</span>
        </button>
      ))}
    </div>
  );
}
