'use client';

import { ROBOT } from '@/config/robot.config';
import { useGameStore } from '@/store/useGameStore';
import { useRobotStore } from '@/store/useRobotStore';
import { GuideBar } from './GuideBar';
import { RobotBubble } from './RobotBubble';
import { RobotPanel } from './RobotPanel';
import { RobotPill } from './RobotPill';
import { useJourney } from './useJourney';
import { useRobotLines } from './useRobotLines';
import { useStarLines } from './useStarLines';
import { useRobotVoice } from './useRobotVoice';
import { useWelcome } from './useWelcome';
import { WelcomeBar } from './WelcomeBar';

const { bubble } = ROBOT;

/** Everything the robot companion shows outside the canvas. */
export function RobotLayer({ isTouch }) {
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const welcoming = useRobotStore((s) => s.view === 'welcome');
  useWelcome();
  useRobotLines(isTouch);
  useRobotVoice();
  useJourney();
  useStarLines();
  if (isClassicView) return null;
  if (phase === 'robot') return welcoming ? <WelcomeBar /> : <RobotPanel />;
  if (phase !== 'explore' && phase !== 'tour') return null;
  return (
    <>
      <RobotBubble top={isTouch ? bubble.touchTop : bubble.margin} />
      {phase === 'explore' && <GuideBar isTouch={isTouch} />}
      {/* On a phone its button sits next to the menu (TouchActions). */}
      {!isTouch && <RobotPill />}
    </>
  );
}
