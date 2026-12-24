'use client';

import { useText } from '@/hooks/useText';
import { toggleFreeCursor } from '@/lib/freeCursor';
import { useCursorStore } from '@/store/useCursorStore';
import { useGameStore } from '@/store/useGameStore';
import styles from './CursorPill.module.css';

/** What the mouse does: turn the view, or point and click. Click or B to change (computers only). */
export function CursorPill() {
  const { cursor } = useText();
  const free = useCursorStore((s) => s.free);
  const phase = useGameStore((s) => s.phase);
  if (phase !== 'explore') return null;

  return (
    <button type="button" id="btn-hud-cursor" className={`${styles.pill} ${free ? styles.free : ''}`} aria-pressed={free} onClick={toggleFreeCursor} title={free ? cursor.look : cursor.release}>
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {free ? <path d="M5 3l14 8-6 1.6L10 19z" /> : <path d="M12 3a6 6 0 0 1 6 6v6a6 6 0 0 1-12 0V9a6 6 0 0 1 6-6zM12 7v4" />}
      </svg>
      <span>{free ? cursor.clicks : cursor.looks}</span>
      <kbd className={styles.kbd}>B</kbd>
    </button>
  );
}
