'use client';

import { useLightingStore } from '@/store/useLightingStore';
import styles from './QualityToggle.module.css';

const OPTIONS = [
  { key: true, label: 'Baked GI' },
  { key: false, label: 'Real-Time' },
];

/** Esc-menu "Lighting" switch, shown only once Cycles-baked lightmaps are loaded. */
export function LightingToggle() {
  const status = useLightingStore((s) => s.bakeStatus);
  const preferBaked = useLightingStore((s) => s.preferBaked);
  const setPreferBaked = useLightingStore((s) => s.setPreferBaked);
  if (status !== 'ready') return null;

  return (
    <div className={`${styles.wrap} ${styles.compact}`}>
      <span className={styles.label} id="lighting-toggle-label">
        Lighting
      </span>
      <div className={styles.segmented} role="radiogroup" aria-labelledby="lighting-toggle-label">
        {OPTIONS.map((o) => (
          <button
            key={o.label}
            type="button"
            role="radio"
            aria-checked={preferBaked === o.key}
            className={preferBaked === o.key ? `${styles.option} ${styles.active}` : styles.option}
            onClick={() => setPreferBaked(o.key)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
