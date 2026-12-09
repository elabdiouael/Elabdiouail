'use client';

import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';
import styles from './QualityToggle.module.css';

/** Discreet Ultra / Balanced graphics segmented control (shadows, AO resolution, pixel ratio). */
export function QualityToggle() {
  const quality = useGameStore((s) => s.quality);
  const setQuality = useGameStore((s) => s.setQuality);

  return (
    <div className={styles.wrap}>
      <span className={styles.label} id="quality-toggle-label">
        Graphics
      </span>
      <div className={styles.segmented} role="radiogroup" aria-labelledby="quality-toggle-label">
        {Object.entries(QUALITY_PRESETS).map(([key, preset]) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={quality === key}
            className={quality === key ? `${styles.option} ${styles.active}` : styles.option}
            onClick={() => setQuality(key)}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
