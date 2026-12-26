'use client';

import { useText } from '@/hooks/useText';
import { CINEMA_PROJECTS, getSeat } from '@/scene/interactions/seatRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { FocusButton } from './FocusButton';
import styles from './TouchActions.module.css';

/** Seated: stand up, and in the cinema change the film or watch it. */
export function TouchSeatBar() {
  const t = useText();
  const seat = getSeat(useVisitorStore((s) => s.seatId));
  const seated = useVisitorStore((s) => s.seatStage === 'seated');
  const index = useVisitorStore((s) => s.cinemaIndex);
  const cycle = useVisitorStore((s) => s.cycleCinema);
  const standUp = useVisitorStore((s) => s.standUp);
  const openInspect = useGameStore((s) => s.openInspect);
  if (!seat || !seated) return null;
  const film = seat.context === 'cinema' ? CINEMA_PROJECTS[index] : null;

  return (
    <>
      <nav className={styles.corner} aria-label={t.touch.menu}><FocusButton /></nav>
      <div className={styles.seatBar} role="toolbar" aria-label={t.seat.bar}>
        {film && (
          <>
            <button type="button" onClick={() => cycle(-1, CINEMA_PROJECTS.length)} aria-label={t.seat.previous}>←</button>
            <button type="button" className={styles.film} onClick={() => openInspect(film.id)}>{t.seat.watch}: {film.title}</button>
            <button type="button" onClick={() => cycle(1, CINEMA_PROJECTS.length)} aria-label={t.seat.next}>→</button>
          </>
        )}
        <button type="button" onClick={standUp}>{seat.context === 'carpet' ? t.seat.leave : t.seat.stand}</button>
      </div>
    </>
  );
}
