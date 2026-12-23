'use client';

import { useGameStore } from '@/store/useGameStore';
import { RobotBubble } from './RobotBubble';
import { RobotPanel } from './RobotPanel';
import { RobotPill } from './RobotPill';
import { useJourney } from './useJourney';
import { useRobotLines } from './useRobotLines';

/** Everything the robot companion shows outside the canvas. */
export function RobotLayer({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  useRobotLines(isTouch);
  useJourney();
  if (isClassicView) return null;
  if (phase === 'robot') return <RobotPanel />;
  if (phase !== 'explore' && phase !== 'tour') return null;
  return (
    <>
      <RobotBubble />
      {/* On a phone its button sits next to the menu (TouchActions). */}
      {!isTouch && <RobotPill />}
    </>
  );
}
