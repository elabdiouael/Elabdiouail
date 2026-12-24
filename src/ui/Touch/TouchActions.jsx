'use client';

import { useGazeTarget } from '@/hooks/useGazeTarget';
import { useText } from '@/hooks/useText';
import { sitOnGazedSeat } from '@/hooks/visitorKeys';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { PromptIcon } from '@/ui/HUD/PromptIcon';
import { RobotFaceIcon } from '@/ui/Robot/RobotFaceIcon';
import { FocusButton } from './FocusButton';
import styles from './TouchActions.module.css';

function act() {
  const { focusedId, openInspect } = useGameStore.getState();
  if (focusedId) openInspect(focusedId);
  else sitOnGazedSeat();
}

function openMap() {
  useMapStore.getState().openMap();
  useGameStore.getState().pause();
}

/** Right thumb: the action of whatever is in view; top right: map, robot, menu. */
export function TouchActions() {
  const { touch } = useText();
  const target = useGazeTarget();
  const openRobot = useGameStore((s) => s.openRobot);
  const pause = useGameStore((s) => s.pause);

  return (
    <>
      <nav className={styles.corner} aria-label={touch.menu}>
        <button type="button" className={styles.round} onClick={openRobot} aria-label={touch.ask}><RobotFaceIcon size={28} /></button>
        <button type="button" className={styles.round} onClick={openMap} aria-label={touch.openMap}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7 9 4zM9 4v13M15 7v13" /></svg>
        </button>
        <button type="button" className={styles.round} onClick={pause} aria-label={touch.openMenu}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <FocusButton />
      </nav>
      {target && (
        <button type="button" id="btn-touch-action" className={styles.action} style={target.accent ? { '--action': target.accent } : undefined} onClick={act}>
          <PromptIcon name={target.icon} className={styles.icon} />
          {target.label}
        </button>
      )}
    </>
  );
}
