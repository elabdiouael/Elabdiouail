'use client';

import { useImmersive } from '@/hooks/useImmersive';
import { useText } from '@/hooks/useText';
import { focusKind } from '@/lib/fullscreen';
import { enterLandscape, leaveLandscape } from '@/lib/landscape';
import { useGameStore } from '@/store/useGameStore';
import { useTouchStore } from '@/store/useTouchStore';
import styles from './TouchActions.module.css';

function enter() {
  if (focusKind() === 'api') enterLandscape();
  else useTouchStore.getState().askFocus();
}

/** Out of focus mode; the Home Screen app has no browser to go back to, so it opens the 2D site. */
function exit() {
  if (focusKind() === 'app') useGameStore.getState().openClassicView();
  else {
    useTouchStore.getState().declineFocus();
    leaveLandscape();
  }
}

/** Corner button: fills the screen with the museum, or gives the browser back. */
export function FocusButton() {
  const { touch } = useText();
  const immersive = useImmersive();
  const runway = useTouchStore((s) => s.runway);

  if (!immersive) {
    return (
      <button type="button" id="btn-focus" className={styles.round} onClick={enter} aria-label={touch.fill}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
      </button>
    );
  }
  if (focusKind() === 'swipe' && !runway) return null; // no bars here to begin with
  return (
    <button type="button" id="btn-focus-exit" className={`${styles.round} ${styles.exit}`} onClick={exit}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></svg>
      {touch.exit}
    </button>
  );
}
