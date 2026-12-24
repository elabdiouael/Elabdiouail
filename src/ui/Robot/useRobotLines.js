'use client';

import { useEffect } from 'react';
import { ROBOT } from '@/config/robot.config';
import { LINES } from '@/data/robot/lines';
import { visitorPose } from '@/lib/visitorPose';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { useGuideStore } from '@/store/useGuideStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';
import { useVisitorStore } from '@/store/useVisitorStore';

const ROOM_CHECK_MS = 700;
/** Subjects already spoken about in this visit. */
const said = new Set();

/** Says a line of data/robot/lines.js once per visit; `pick` finds it in the visitor's language. */
function sayOnce(key, pick) {
  if (said.has(key)) return;
  const text = pick(LINES[useLanguageStore.getState().language]);
  if (!text) return;
  said.add(key);
  useRobotStore.getState().say(text);
}

/** Greets a visitor it has not welcomed yet, and comments each room once when it is not leading them. */
export function useRobotLines(isTouch) {
  const walking = useGameStore((s) => s.phase === 'explore' && s.sceneReady);
  const expecting = useRobotStore((s) => s.expecting);
  const active = walking && !expecting;

  useEffect(() => {
    if (!active) return undefined;
    const hello = useRobotStore.getState().greeted ? 0 : setTimeout(() => {
      useRobotStore.setState({ greeted: true });
      sayOnce('hello', (lines) => lines.greeting);
      useRobotStore.getState().wave();
    }, ROBOT.bubble.greetDelay);
    const rooms = setInterval(() => {
      const { bubble, greeted } = useRobotStore.getState();
      if (!greeted || bubble || useGuideStore.getState().stage) return;
      const zone = zoneAt(visitorPose.x, visitorPose.z);
      sayOnce(zone, (lines) => (isTouch && lines.roomsTouch[zone]) || lines.rooms[zone]);
    }, ROOM_CHECK_MS);
    return () => {
      clearTimeout(hello);
      clearInterval(rooms);
    };
  }, [active, isTouch]);

  useEffect(() => useVisitorStore.subscribe((s, prev) => {
    if (s.seatStage === 'seated' && prev.seatStage !== 'seated' && getSeat(s.seatId)?.zone === 'lounge') sayOnce('tea', (lines) => lines.tea);
  }), []);
}
