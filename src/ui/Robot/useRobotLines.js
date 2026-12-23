'use client';

import { useEffect } from 'react';
import { ROBOT } from '@/config/robot.config';
import { GREETING, ROOM_LINES, ROOM_LINES_TOUCH, TEA_LINE } from '@/data/robot/persona';
import { playRobotChirp } from '@/lib/robot/robotSound';
import { visitorPose } from '@/lib/visitorPose';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { useRobotStore } from '@/store/useRobotStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { getSeat } from '@/scene/interactions/seatRegistry';

const ROOM_CHECK_MS = 700;
/** Lines already said in this visit. */
const said = new Set();

function sayOnce(key, text) {
  if (!text || said.has(key)) return;
  said.add(key);
  useRobotStore.getState().say(text);
}

/** Greets the visitor, comments each room once, and chirps when it answers or delivers. */
export function useRobotLines(isTouch) {
  const roomLines = isTouch ? ROOM_LINES_TOUCH : ROOM_LINES;
  const phase = useGameStore((s) => s.phase);
  const sceneReady = useGameStore((s) => s.sceneReady);
  const walking = phase === 'explore' && sceneReady;

  useEffect(() => {
    if (!walking) return undefined;
    const hello = said.has('hello') ? 0 : setTimeout(() => {
      sayOnce('hello', GREETING);
      useRobotStore.getState().wave();
    }, ROBOT.bubble.greetDelay);
    const rooms = setInterval(() => {
      const { bubble } = useRobotStore.getState();
      const zone = zoneAt(visitorPose.x, visitorPose.z);
      if (said.has('hello') && !bubble) sayOnce(zone, roomLines[zone]);
    }, ROOM_CHECK_MS);
    return () => {
      clearTimeout(hello);
      clearInterval(rooms);
    };
  }, [walking, roomLines]);

  useEffect(() => useVisitorStore.subscribe((s, prev) => {
    if (s.seatStage === 'seated' && prev.seatStage !== 'seated' && getSeat(s.seatId)?.zone === 'lounge') sayOnce('tea', TEA_LINE);
  }), []);

  useEffect(() => useRobotStore.subscribe((s, prev) => {
    if (!useGameStore.getState().soundOn) return;
    if (s.bubble && s.bubble !== prev.bubble) playRobotChirp([0, 2]);
    if (prev.thinking && !s.thinking) playRobotChirp([1, 2]);
    if (s.delivery === 'delivered' && prev.delivery !== 'delivered') playRobotChirp([0, 1, 2, 3]);
  }), []);
}
