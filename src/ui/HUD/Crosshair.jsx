'use client';

import { ROBOT } from '@/config/robot.config';
import { ROBOT_NAME } from '@/data/robot/persona';
import { getExhibitById } from '@/data/exhibitRegistry';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import styles from './Crosshair.module.css';
import { PromptIcon } from './PromptIcon';
import { SeatHint } from './SeatHint';

/**
 * Center reticle + diegetic "[E] …" prompt: exhibits first, then the seat
 * under the gaze. While seated it hands over to the seat hint bar.
 */
export function Crosshair() {
  const phase = useGameStore((s) => s.phase);
  const focusedId = useGameStore((s) => s.focusedId);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const gazeSeatId = useVisitorStore((s) => s.gazeSeatId);
  const seatId = useVisitorStore((s) => s.seatId);

  if (phase !== 'explore' || isClassicView) return null;
  if (seatId) return <SeatHint />;

  const exhibit = getExhibitById(focusedId);
  const robot = focusedId === ROBOT.id;
  const seat = exhibit || robot ? null : getSeat(gazeSeatId);
  const label = robot ? `Talk to ${ROBOT_NAME}` : exhibit ? exhibitPrompt(exhibit) : seat ? 'Sit & Relax' : '';
  const icon = robot ? 'talk' : exhibit ? (exhibit.kind === 'project' ? 'watch' : 'inspect') : 'sit';
  const isActive = Boolean(label);
  const accentStyle = exhibit?.accentColor ? { '--reticle-accent': exhibit.accentColor } : undefined;

  return (
    <div className={styles.wrapper} aria-hidden="true" style={accentStyle}>
      <span className={`${styles.reticle} ${isActive ? styles.reticleActive : ''}`} />
      <span className={`${styles.prompt} ${isActive ? styles.promptVisible : ''}`}>
        <kbd className={styles.key}>E</kbd>
        {isActive && <PromptIcon name={icon} className={styles.icon} />}
        {label}
      </span>
    </div>
  );
}
