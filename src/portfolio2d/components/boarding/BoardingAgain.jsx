'use client';

import { useRef } from 'react';
import { BoardingCard } from '@/portfolio2d/components/boarding/BoardingCard';
import { useFeelStore } from '@/portfolio2d/feel/feelStore';
import { useDialogFocus } from '@/portfolio2d/hooks/useDialogFocus';
import styles from '@/portfolio2d/components/boarding/BoardingAgain.module.css';

const leave = () => useFeelStore.getState().leave();

/** The same switches as at the door, opened from the foot of the page. */
export function BoardingAgain() {
  const asking = useFeelStore((s) => s.asking);
  const ref = useRef(null);
  useDialogFocus(ref, asking, leave);
  if (!asking) return null;
  return (
    <div ref={ref} className={styles.veil} onClick={(e) => e.target === e.currentTarget && leave()}>
      <BoardingCard again />
    </div>
  );
}
