'use client';

import { ROBOT_NAME } from '@/data/robot/persona';
import { useGameStore } from '@/store/useGameStore';
import { RobotFaceIcon } from './RobotFaceIcon';
import styles from './RobotPill.module.css';
import tile from './tile.module.css';

/** Always-visible way to call the robot: press R, or tap. */
export function RobotPill() {
  const openRobot = useGameStore((s) => s.openRobot);
  return (
    <button type="button" id="btn-hud-robot" className={`${tile.blue} ${styles.pill}`} onClick={openRobot} aria-keyshortcuts="R">
      <RobotFaceIcon />
      <span>Ask {ROBOT_NAME}</span>
      <kbd className={styles.kbd}>R</kbd>
    </button>
  );
}
