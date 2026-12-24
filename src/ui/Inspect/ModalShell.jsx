'use client';

import { useEffect, useRef } from 'react';
import { useText } from '@/hooks/useText';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './Modal.module.css';

const FOCUSABLE = 'a[href], button:not([disabled]), input, video[controls], [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog frame for inspect modals: focus moves in on open, Tab is
 * trapped, focus returns on close. Esc is handled by useKeyboardControls.
 */
export function ModalShell({ labelId, eyebrow, title, accent, wide = false, children }) {
  const { inspect } = useText();
  const dialogRef = useRef(null);
  const closeInspect = useGameStore((s) => s.closeInspect);
  const phaseBefore = useGameStore((s) => s.phaseBeforeInspect);

  useEffect(() => {
    const previous = document.activeElement;
    dialogRef.current?.querySelector(FOCUSABLE)?.focus();
    return () => previous?.focus?.();
  }, []);

  const onKeyDown = (e) => {
    if (e.key !== 'Tab') return;
    const nodes = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const close = () => {
    closeInspect();
    // A click is a user gesture, so walking can resume without a second click.
    if (phaseBefore === 'explore') requestGalleryPointerLock();
  };

  return (
    <div className={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        ref={dialogRef}
        className={`${styles.dialog} ${wide ? styles.wide : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        style={accent ? { '--modal-accent': accent } : undefined}
        onKeyDown={onKeyDown}
      >
        <header className={styles.header}>
          <div>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            <h2 id={labelId} className={styles.title}>{title}</h2>
          </div>
          <button type="button" className={styles.close} onClick={close} aria-label={inspect.close}>
            <span aria-hidden="true">×</span>
            <kbd className={styles.kbd}>Esc</kbd>
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}
