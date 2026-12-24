'use client';

import { useGazeTarget } from '@/hooks/useGazeTarget';
import { useGameStore } from '@/store/useGameStore';
import { useCursorStore } from '@/store/useCursorStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import styles from './Crosshair.module.css';
import { CursorPrompt } from './CursorPrompt';
import { PromptIcon } from './PromptIcon';
import { SeatHint } from './SeatHint';

/**
 * Center reticle + diegetic "[E] …" prompt for whatever is under the gaze. While
 * seated it hands over to the seat hint bar, with a free cursor to CursorPrompt. On touch the thumb button names the action.
 */
export function Crosshair({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const seatId = useVisitorStore((s) => s.seatId);
  const cursorFree = useCursorStore((s) => s.free);
  const target = useGazeTarget();

  if (phase !== 'explore' || isClassicView) return null;
  if (seatId) return isTouch ? null : <SeatHint />;
  if (cursorFree) return <CursorPrompt />;
  const accentStyle = target?.accent ? { '--reticle-accent': target.accent } : undefined;

  return (
    <div className={styles.wrapper} aria-hidden="true" style={accentStyle}>
      <span className={`${styles.reticle} ${target ? styles.reticleActive : ''}`} />
      {!isTouch && (
        <span className={`${styles.prompt} ${target ? styles.promptVisible : ''}`}>
          <kbd className={styles.key}>E</kbd>
          {target && <PromptIcon name={target.icon} className={styles.icon} />}
          {target?.label}
        </span>
      )}
    </div>
  );
}
