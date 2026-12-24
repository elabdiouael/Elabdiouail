'use client';

import { useEffect } from 'react';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { LINES } from '@/data/robot/lines';
import { fillIn } from '@/data/ui';
import { useGameStore } from '@/store/useGameStore';
import { useGuideStore } from '@/store/useGuideStore';
import { useJourneyStore } from '@/store/useJourneyStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';

const TOTAL = TOUR_STOPS.length;

function lineFor(count) {
  const { first, half, last } = LINES[useLanguageStore.getState().language].journey;
  if (count === 1) return fillIn(first, { left: TOTAL - 1 });
  if (count === Math.ceil(TOTAL / 2)) return half;
  return count === TOTAL ? last : null;
}

/** An exhibit counts as seen once it is opened, or reached by the guided tour or behind the robot, which keeps count when it is not busy leading. */
export function useJourney() {
  const reached = useGameStore((s) => s.inspectId ?? (s.phase === 'tour' ? s.focusedId : null));
  const leading = useGuideStore((s) => Boolean(s.stage));
  const walking = useGameStore((s) => s.phase === 'explore' || s.phase === 'tour') && !leading;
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
