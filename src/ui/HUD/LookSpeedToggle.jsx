'use client';

import { TOUCH_CONFIG } from '@/config/touch.config';
import { useTouchStore } from '@/store/useTouchStore';
import styles from './QualityToggle.module.css';

/** Menu switch on phones: how fast the view turns under the finger. */
export function LookSpeedToggle() {
  const lookSpeed = useTouchStore((s) => s.lookSpeed);
  const setLookSpeed = useTouchStore((s) => s.setLookSpeed);

  return (
    <div className={`${styles.wrap} ${styles.compact}`}>
      <span className={styles.label} id="look-speed-label">Look speed</span>
      <div className={styles.segmented} role="radiogroup" aria-labelledby="look-speed-label">
        {Object.keys(TOUCH_CONFIG.lookSpeeds).map((key) => (
          <button key={key} type="button" role="radio" aria-checked={lookSpeed === key}
            className={lookSpeed === key ? `${styles.option} ${styles.active}` : styles.option} onClick={() => setLookSpeed(key)}>
            {key[0].toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
