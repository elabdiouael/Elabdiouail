'use client';

import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

/** Switch-style toggle button. */
export function ToggleControl({ label, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className={styles.toggle} onClick={() => onChange(!checked)}>
      <span className={styles.knob} aria-hidden="true" />
      {label}
    </button>
  );
}
