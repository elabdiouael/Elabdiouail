'use client';

import { useGameStore } from '@/store/useGameStore';
import styles from './ControlsBar.module.css';

/** Keyboard help (desktop only; phones get TouchControls). */
export function ControlsBar() {
  const phase = useGameStore((s) => s.phase);
  const isPointerLocked = useGameStore((s) => s.isPointerLocked);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);

  if (isClassicView || (phase !== 'explore' && phase !== 'tour')) {
    return null;
  }

  const hintText =
    phase === 'tour'
      ? '← / → navigate exhibits · E inspect · R ask the robot · Esc exit tour'
      : isPointerLocked
        ? 'WASD move · Shift sprint · Mouse look · E / Click inspect · R robot · T tour · N map · L light · P photo · F stats · M sound · Esc menu'
        : 'Click to look around · WASD move · E inspect / sit · R robot · C crouch · T tour · N map · L light · P photo · Esc menu';

  const showClickableButtons = !isPointerLocked || phase === 'tour';

  return (
    <div className={styles.bar} role="region" aria-label="Gallery controls">
      <span className={styles.hints}>{hintText}</span>

      {showClickableButtons && (
        <>
          <span className={styles.divider} aria-hidden="true" />

          {phase === 'explore' && (
            <button
              type="button"
              id="btn-hud-guided-tour"
              className={styles.actionBtn}
              onClick={() => startTour(0)}
              aria-label="Switch to guided tour mode"
            >
              Guided Tour
            </button>
          )}

          <button
            type="button"
            id="btn-hud-classic-view"
            className={styles.classicBtn}
            onClick={openClassicView}
            aria-label="Open the 2D architectural portfolio"
          >
            2D Portfolio
          </button>
        </>
      )}
    </div>
  );
}
