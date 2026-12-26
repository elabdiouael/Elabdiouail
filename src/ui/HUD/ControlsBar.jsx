'use client';

import { useText } from '@/hooks/useText';
import { useCursorStore } from '@/store/useCursorStore';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import styles from './ControlsBar.module.css';

/** Keyboard help (desktop only; phones get TouchControls). */
export function ControlsBar() {
  const { controls } = useText();
  const phase = useGameStore((s) => s.phase);
  const seated = useVisitorStore((s) => Boolean(s.seatId)); // the seat has its own hint in the same place
  const isPointerLocked = useGameStore((s) => s.isPointerLocked);
  const cursorFree = useCursorStore((s) => s.free);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const startTour = useGameStore((s) => s.startTour);
  const openClassicView = useGameStore((s) => s.openClassicView);

  if (isClassicView || (seated && phase === 'explore') || (phase !== 'explore' && phase !== 'tour')) {
    return null;
  }

  const exploring = cursorFree ? controls.cursor : isPointerLocked ? controls.locked : controls.free;
  const hintText = phase === 'tour' ? controls.tour : exploring;

  const showClickableButtons = !isPointerLocked || phase === 'tour';

  return (
    <div className={styles.bar} role="region" aria-label={controls.region}>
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
            >
              {controls.guidedTour}
            </button>
          )}

          <button
            type="button"
            id="btn-hud-classic-view"
            className={styles.classicBtn}
            onClick={openClassicView}
          >
            {controls.classic}
          </button>
        </>
      )}
    </div>
  );
}
