'use client';

import { QualityToggle } from '@/components/HUD/QualityToggle';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './PauseMenu.module.css';

export function PauseMenu() {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const resume = useGameStore((s) => s.resume);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);

  if (phase !== 'paused' || isClassicView) {
    return null;
  }

  const handleResume = () => {
    resume();
    requestGalleryPointerLock();
  };

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-menu-heading"
      id="pause-menu"
    >
      <div className={styles.dialog}>
        <span className={styles.eyebrow}>Exhibition Paused</span>
        <h2 id="pause-menu-heading" className={styles.heading}>
          Take Your Time
        </h2>
        <p className={styles.caption}>
          Resume walking freely through the gallery, switch to the curated
          viewpoint tour, or browse the classic project index.
        </p>

        <div className={styles.menuList}>
          <button
            type="button"
            id="btn-pause-resume"
            className={styles.primaryBtn}
            onClick={handleResume}
            aria-label="Resume walking in first-person mode"
          >
            Resume Exploring
          </button>

          <button
            type="button"
            id="btn-pause-tour"
            className={styles.secondaryBtn}
            onClick={() => startTour(0)}
            aria-label="Start guided gallery tour"
          >
            Guided Tour
          </button>

          <button
            type="button"
            id="btn-pause-classic"
            className={styles.secondaryBtn}
            onClick={openClassicView}
            aria-label="Open classic HTML portfolio view"
          >
            Classic HTML View
          </button>
        </div>

        <QualityToggle />
      </div>
    </div>
  );
}
