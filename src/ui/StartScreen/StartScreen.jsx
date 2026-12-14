'use client';

import { LoadingProgress } from '@/ui/Loading/LoadingProgress';
import { PROFILE } from '@/data/cv';
import { getExhibitById } from '@/data/exhibitRegistry';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './StartScreen.module.css';

export function StartScreen({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const enterExplore = useGameStore((s) => s.enterExplore);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);
  const arrival = getExhibitById(useGameStore((s) => s.arrivalId));

  const sceneReady = useGameStore((s) => s.sceneReady);
  const notReady = !sceneReady;

  if (phase !== 'start' || isClassicView) {
    return null;
  }

  const handleEnterExplore = () => {
    enterExplore();
    requestGalleryPointerLock();
  };

  const handleStartTour = () => {
    startTour(0);
  };

  return (
    <section
      className={styles.backdrop}
      aria-label="Gallery entrance"
      id="start-screen"
    >
      <div className={styles.panel}>
        <span className={styles.eyebrow}>
          Interactive Tech & Engineering Museum
        </span>
        <h1 className={styles.title}>{PROFILE.name}</h1>
        <p className={styles.curator}>
          {PROFILE.title} · {PROFILE.location}
        </p>
        <p className={styles.lead}>
          Walk a sunlit contemporary museum: the career &amp; CV wing on the left,
          the project cinema gallery on the right, and the courtyard lounge ahead.
          Press E at any exhibit to inspect it, or T for the guided tour.
        </p>

        {arrival && (
          <p className={styles.arrival}>
            Arriving in front of <strong>{arrival.title}</strong>
          </p>
        )}

        <LoadingProgress />

        <div className={styles.actions}>
          {isTouch ? (
            <>
              <button
                type="button"
                id="btn-quick-tour-primary"
                className={styles.primaryBtn}
                disabled={notReady}
                aria-disabled={notReady}
                onClick={handleStartTour}
                aria-label="Start guided gallery tour"
              >
                Start Quick Tour
              </button>
              <button
                type="button"
                id="btn-classic-secondary"
                className={styles.secondaryBtn}
                onClick={openClassicView}
                aria-label="Open the 2D architectural portfolio"
              >
                2D Portfolio
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                id="btn-enter-gallery"
                className={styles.primaryBtn}
                disabled={notReady}
                aria-disabled={notReady}
                onClick={handleEnterExplore}
                aria-label="Enter 3D gallery in first-person walk mode"
              >
                Enter Gallery
              </button>
              <button
                type="button"
                id="btn-quick-tour"
                className={styles.secondaryBtn}
                disabled={notReady}
                aria-disabled={notReady}
                onClick={handleStartTour}
                aria-label="Take an automated guided tour of all exhibits"
              >
                Quick Tour
              </button>
            </>
          )}
        </div>

        <div className={styles.footerRow}>
          <span>
            {isTouch
              ? 'Touch screen detected · Guided Tour enabled'
              : 'WASD to walk · Mouse to look · E or Click to open'}
          </span>
          <button
            type="button"
            id="btn-start-classic-link"
            className={styles.classicBtn}
            onClick={openClassicView}
            aria-label="Open the 2D architectural portfolio"
          >
            2D Portfolio →
          </button>
        </div>
      </div>
    </section>
  );
}
