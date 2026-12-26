'use client';

import { useText } from '@/hooks/useText';
import { CINEMA_PROJECTS, getSeat } from '@/scene/interactions/seatRegistry';
import { useVisitorStore } from '@/store/useVisitorStore';
import styles from './Crosshair.module.css';
import { PromptIcon } from './PromptIcon';

/** Bottom-center hint while seated; cinema seats add project switching and Watch. */
export function SeatHint() {
  const t = useText();
  const seatId = useVisitorStore((s) => s.seatId);
  const stage = useVisitorStore((s) => s.seatStage);
  const cinemaIndex = useVisitorStore((s) => s.cinemaIndex);
  const seat = getSeat(seatId);
  if (!seat || stage !== 'seated') return null;
  const cinema = seat.context === 'cinema';
  const project = cinema ? CINEMA_PROJECTS[cinemaIndex] : null;

  return (
    <div className={styles.seatHint} role="status">
      {project && (
        <span className={styles.seatTitle}>
          <PromptIcon name="watch" className={styles.icon} />
          {project.title}
        </span>
      )}
      {cinema && (
        <>
          <span className={styles.seatItem}><kbd className={styles.key}>←</kbd><kbd className={styles.key}>→</kbd> {t.seat.film}</span>
          <span className={styles.seatItem}><kbd className={styles.key}>Enter</kbd> {t.seat.watch}</span>
        </>
      )}
      <span className={styles.seatItem}>
        <kbd className={styles.key}>E</kbd>
        <PromptIcon name="stand" className={styles.icon} />
        {seat.context === 'carpet' ? t.seat.leave : t.seat.stand}
      </span>
    </div>
  );
}
