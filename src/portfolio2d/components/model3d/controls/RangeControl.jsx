'use client';

import { useId } from 'react';
import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

/** Labelled slider with live value (fill tracks via --p). */
export function RangeControl({ label, value, min, max, step, onChange, format = (v) => v }) {
  const id = useId();
  return (
    <div className={styles.group}>
      <label htmlFor={id} className={styles.rangeLabel}>
        <span>{label}</span>
        <output htmlFor={id}>{format(value)}</output>
      </label>
      <input id={id} className={styles.range} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ '--p': `${((value - min) / (max - min)) * 100}%` }} />
    </div>
  );
}
