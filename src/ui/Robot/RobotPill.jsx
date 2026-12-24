'use client';

import { useText } from '@/hooks/useText';
import { useGameStore } from '@/store/useGameStore';
import { RobotFaceIcon } from './RobotFaceIcon';
import styles from './RobotPill.module.css';
import tile from './tile.module.css';

/** Always-visible way to call the robot: press R, or tap. */
export function RobotPill() {
  const { robot } = useText();
  const openRobot = useGameStore((s) => s.openRobot);
  return (
    <button type="button" id="btn-hud-robot" className={`${tile.blue} ${styles.pill}`} onClick={openRobot} aria-keyshortcuts="R">
      <RobotFaceIcon />
      <span>{robot.pill}</span>
      <kbd className={styles.kbd}>R</kbd>
    </button>
  );
}
