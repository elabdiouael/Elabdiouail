'use client';

import { useProgress } from '@react-three/drei';
import { ABOUT_EXHIBIT } from '@/data/projects';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './StartScreen.module.css';

export function StartScreen({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const enterExplore = useGameStore((s) => s.enterExplore);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);

  const { active, progress } = useProgress();

  if (phase !== 'start' || isClassicView) {
    return null;
  }

  const displayPercent = active ? Math.round(progress) : 100;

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
          Architectural 3D Residence · Dar & Studio Collection
        </span>
        <h1 className={styles.title}>The Gallery House</h1>
        <p className={styles.curator}>
          {ABOUT_EXHIBIT.title} — {ABOUT_EXHIBIT.role}
        </p>
        <p className={styles.lead}>
          Explore a sunlit Moroccan architectural residence — from the carved
          cedar Sdader salon and central skylight patio through arched gallery
          wings and up the staircase to the mezzanine overlook.
        </p>

        <div className={styles.progressWrap} aria-live="polite">
          <div className={styles.progressMeta}>
            <span>{active ? 'Preparing gallery space' : 'Exhibition ready'}</span>
            <span>{displayPercent}%</span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${displayPercent}%` }}
            />
          </div>
        </div>

        <div className={styles.actions}>
          {isTouch ? (
            <>
              <button
                type="button"
                id="btn-quick-tour-primary"
                className={styles.primaryBtn}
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
                aria-label="Open classic HTML portfolio view"
              >
                Classic View
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                id="btn-enter-gallery"
                className={styles.primaryBtn}
                onClick={handleEnterExplore}
                aria-label="Enter 3D gallery in first-person walk mode"
              >
                Enter Gallery
              </button>
              <button
                type="button"
                id="btn-quick-tour"
                className={styles.secondaryBtn}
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
            aria-label="Switch to classic HTML list of projects"
          >
            Classic HTML view →
          </button>
        </div>
      </div>
    </section>
  );
}
