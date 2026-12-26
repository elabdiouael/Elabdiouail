'use client';

import { LanguageToggle } from '@/ui/HUD/LanguageToggle';
import { LightingToggle } from '@/ui/HUD/LightingToggle';
import { LookSpeedToggle } from '@/ui/HUD/LookSpeedToggle';
import { QualityToggle } from '@/ui/HUD/QualityToggle';
import { useText } from '@/hooks/useText';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { useStarStore } from '@/store/useStarStore';
import { fillIn } from '@/data/ui';
import styles from './PauseMenu.module.css';

export function PauseMenu({ isTouch }) {
  const { menu, controls, stars } = useText();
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
  const starsOpen = useStarStore((s) => s.open);
  const starsFound = useStarStore((s) => s.found.length);

  if (phase !== 'paused' || isClassicView || mapOpen || starsOpen) {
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
        <span className={styles.eyebrow}>{menu.eyebrow}</span>
        <h2 id="pause-menu-heading" className={styles.heading}>
          {menu.title}
        </h2>
        <p className={styles.caption}>
          {menu.text}
        </p>

        <div className={styles.menuList}>
          <button
            type="button"
            id="btn-pause-resume"
            className={styles.primaryBtn}
            onClick={handleResume}
          >
            {menu.resume}
          </button>

          <button
            type="button"
            id="btn-pause-tour"
            className={styles.secondaryBtn}
            onClick={() => startTour(0)}
          >
            {controls.guidedTour}
          </button>

          <button
            type="button"
            id="btn-pause-map"
            className={styles.secondaryBtn}
            onClick={openMap}
          >
            {menu.map} <kbd>N</kbd>
          </button>

          <button
            type="button"
            id="btn-pause-stars"
            className={styles.secondaryBtn}
            onClick={() => useStarStore.getState().setOpen(true)}
          >
            {stars.open} ({fillIn(stars.count, { n: starsFound })}) <kbd>O</kbd>
          </button>

          <button
            type="button"
            id="btn-pause-classic"
            className={styles.secondaryBtn}
            onClick={openClassicView}
          >
            {controls.classic}
          </button>
        </div>

        <LanguageToggle />
        <QualityToggle />
        <LightingToggle />
        {isTouch && <LookSpeedToggle />}

        <div className={styles.switchRow}>
          <button type="button" className={styles.switchBtn} aria-pressed={showPerf} onClick={togglePerf}>
            {menu.fps} <kbd>F</kbd>
          </button>
          <button type="button" className={styles.switchBtn} aria-pressed={soundOn} onClick={toggleSound}>
            {menu.sound} <kbd>M</kbd>
          </button>
        </div>
      </div>
    </div>
  );
}
