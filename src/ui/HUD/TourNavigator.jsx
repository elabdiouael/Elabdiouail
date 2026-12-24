'use client';

import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { useText } from '@/hooks/useText';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './TourNavigator.module.css';

export function TourNavigator({ isTouch }) {
  const { tour } = useText();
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
    exitTour('explore');
    if (!isTouch) requestGalleryPointerLock();
  };

  return (
    <nav
      className={styles.dock}
      aria-label={tour.label}
      id="tour-navigator"
    >
      <button
        type="button"
        id="btn-tour-prev"
        className={styles.navBtn}
        onClick={prevExhibit}
        aria-label={tour.previousLabel}
      >
        {tour.previous}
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
        aria-label={tour.nextLabel}
      >
        {tour.next}
      </button>

      <button
        type="button"
        id="btn-tour-exit"
        className={styles.exitBtn}
        onClick={handleExit}
      >
        {tour.exit}
      </button>
    </nav>
  );
}
