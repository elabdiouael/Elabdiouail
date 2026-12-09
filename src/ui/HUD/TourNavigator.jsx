'use client';

import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './TourNavigator.module.css';

export function TourNavigator({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const tourIndex = useGameStore((s) => s.tourIndex);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const prevExhibit = useGameStore((s) => s.prevExhibit);
  const nextExhibit = useGameStore((s) => s.nextExhibit);
  const exitTour = useGameStore((s) => s.exitTour);

  if (phase !== 'tour' || isClassicView) {
    return null;
  }

  const currentStop = TOUR_STOPS[tourIndex] || TOUR_STOPS[0];

  const handleExit = () => {
    if (isTouch) {
      exitTour('start');
    } else {
      exitTour('explore');
      requestGalleryPointerLock();
    }
  };

  return (
    <nav
      className={styles.dock}
      aria-label="Guided tour navigation"
      id="tour-navigator"
    >
      <button
        type="button"
        id="btn-tour-prev"
        className={styles.navBtn}
        onClick={prevExhibit}
        aria-label="Previous exhibit"
      >
        ← Prev
      </button>

      <div className={styles.status} aria-live="polite">
        <span className={styles.counter}>
          {tourIndex + 1} / {TOUR_STOPS.length}
        </span>
        {currentStop && (
          <span className={styles.stopName}>{currentStop.title}</span>
        )}
      </div>

      <button
        type="button"
        id="btn-tour-next"
        className={styles.navBtn}
        onClick={nextExhibit}
        aria-label="Next exhibit"
      >
        Next →
      </button>

      <button
        type="button"
        id="btn-tour-exit"
        className={styles.exitBtn}
        onClick={handleExit}
        aria-label={isTouch ? 'Return to entrance' : 'Exit tour and walk freely'}
      >
        {isTouch ? 'Entrance' : 'Walk Here'}
      </button>
    </nav>
  );
}
