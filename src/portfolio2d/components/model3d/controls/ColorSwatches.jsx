'use client';

import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

/** Glaze color swatches (radio group); "Original" keeps the model's own colors. */
export function ColorSwatches({ swatches, value, onChange }) {
  return (
    <fieldset className={styles.group}>
      <legend>Glaze</legend>
      <div className={styles.swatches} role="radiogroup" aria-label="Glaze color">
        {swatches.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={value === s.color}
            aria-label={s.label}
            title={s.label}
            className={styles.swatch}
            data-original={s.color ? undefined : true}
            style={{ '--sw': s.color ?? 'transparent' }}
            onClick={() => onChange(s.color)}
          />
        ))}
      </div>
    </fieldset>
  );
}
