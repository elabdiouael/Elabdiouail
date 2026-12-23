'use client';

import { LightingToggle } from '@/ui/HUD/LightingToggle';
import { LookSpeedToggle } from '@/ui/HUD/LookSpeedToggle';
import { QualityToggle } from '@/ui/HUD/QualityToggle';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import styles from './PauseMenu.module.css';

export function PauseMenu({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const resume = useGameStore((s) => s.resume);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);
  const showPerf = useGameStore((s) => s.showPerf);
  const togglePerf = useGameStore((s) => s.togglePerf);
  const soundOn = useGameStore((s) => s.soundOn);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const mapOpen = useMapStore((s) => s.open);
  const openMap = useMapStore((s) => s.openMap);

  if (phase !== 'paused' || isClassicView || mapOpen) {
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
        <span className={styles.eyebrow}>Museum Paused</span>
        <h2 id="pause-menu-heading" className={styles.heading}>
          Take Your Time
        </h2>
        <p className={styles.caption}>
          Resume walking freely through the museum, switch to the guided
          tour, or open the 2D architectural portfolio.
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
            id="btn-pause-map"
            className={styles.secondaryBtn}
            onClick={openMap}
            aria-label="Open the museum map and teleport to an exhibit"
          >
            Museum Map <kbd>N</kbd>
          </button>

          <button
            type="button"
            id="btn-pause-classic"
            className={styles.secondaryBtn}
            onClick={openClassicView}
            aria-label="Open the 2D architectural portfolio"
          >
            2D Portfolio
          </button>
        </div>

        <QualityToggle />
        <LightingToggle />
        {isTouch && <LookSpeedToggle />}

        <div className={styles.switchRow}>
          <button type="button" className={styles.switchBtn} aria-pressed={showPerf} onClick={togglePerf}>
            FPS &amp; draw calls <kbd>F</kbd>
          </button>
          <button type="button" className={styles.switchBtn} aria-pressed={soundOn} onClick={toggleSound}>
            Ambient sound <kbd>M</kbd>
          </button>
        </div>
      </div>
    </div>
  );
}
