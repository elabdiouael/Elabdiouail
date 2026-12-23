'use client';

import { CINEMA_PROJECTS, getSeat } from '@/scene/interactions/seatRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { FocusButton } from './FocusButton';
import styles from './TouchActions.module.css';

/** Seated: stand up, and in the cinema change the film or watch it. */
export function TouchSeatBar() {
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
      <nav className={styles.corner} aria-label="Museum menu"><FocusButton /></nav>
      <div className={styles.seatBar} role="toolbar" aria-label="Seat">
        {film && (
          <>
            <button type="button" onClick={() => cycle(-1, CINEMA_PROJECTS.length)} aria-label="Previous film">←</button>
            <button type="button" className={styles.film} onClick={() => openInspect(film.id)}>Watch {film.title}</button>
            <button type="button" onClick={() => cycle(1, CINEMA_PROJECTS.length)} aria-label="Next film">→</button>
          </>
        )}
        <button type="button" onClick={standUp}>Stand up</button>
      </div>
    </>
  );
}
