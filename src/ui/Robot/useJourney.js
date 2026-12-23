'use client';

import { useEffect } from 'react';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { JOURNEY_LINES } from '@/data/robot/persona';
import { useGameStore } from '@/store/useGameStore';
import { useJourneyStore } from '@/store/useJourneyStore';
import { useRobotStore } from '@/store/useRobotStore';

const TOTAL = TOUR_STOPS.length;

function lineFor(count) {
  if (count === 1) return JOURNEY_LINES.first(TOTAL - 1);
  if (count === Math.ceil(TOTAL / 2)) return JOURNEY_LINES.half;
  return count === TOTAL ? JOURNEY_LINES.last : null;
}

/** An exhibit counts as seen once it is opened, or reached by the guided tour. The robot keeps count. */
export function useJourney() {
  const reached = useGameStore((s) => s.inspectId ?? (s.phase === 'tour' ? s.focusedId : null));
  const walking = useGameStore((s) => s.phase === 'explore' || s.phase === 'tour');
  const count = useJourneyStore((s) => s.seen.length);

  useEffect(() => {
    if (reached) useJourneyStore.getState().markSeen(reached);
  }, [reached]);

  useEffect(() => {
    const line = walking && count > 0 && !useJourneyStore.getState().told.has(count) ? lineFor(count) : null;
    if (!line) return;
    useJourneyStore.getState().told.add(count);
    const { say, wave } = useRobotStore.getState();
    say(line);
    if (count === TOTAL) wave();
  }, [count, walking]);
}
