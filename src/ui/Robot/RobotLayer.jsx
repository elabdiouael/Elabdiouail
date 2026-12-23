'use client';

import { useGameStore } from '@/store/useGameStore';
import { RobotBubble } from './RobotBubble';
import { RobotPanel } from './RobotPanel';
import { RobotPill } from './RobotPill';
import { useRobotLines } from './useRobotLines';

/** Everything the robot companion shows outside the canvas. */
export function RobotLayer() {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  useRobotLines();
  if (isClassicView) return null;
  if (phase === 'robot') return <RobotPanel />;
  if (phase !== 'explore' && phase !== 'tour') return null;
  return (
    <>
      <RobotBubble />
      <RobotPill />
    </>
  );
}
