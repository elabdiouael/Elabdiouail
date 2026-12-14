'use client';

import styles from '@/portfolio2d/components/feedback/Toast.module.css';

/** Polite live-region toast (copy confirmations, form status). */
export function Toast({ message }) {
  return (
    <div className={styles.region} role="status" aria-live="polite">
      {message && (
        <span key={message.id} className={styles.toast}>
          <span className={styles.diamond} aria-hidden="true" />
          {message.text}
        </span>
      )}
    </div>
  );
}
