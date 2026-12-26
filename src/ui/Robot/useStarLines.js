'use client';

import { useEffect } from 'react';
import { LINES } from '@/data/robot/lines';
import { fillIn } from '@/data/ui';
import { chime } from '@/lib/audio/chime';
import { useGameStore } from '@/store/useGameStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';
import { hasAllStars, useStarStore } from '@/store/useStarStore';

/** Zelli is happy about every lost star the visitor finds in the museum. */
export function useStarLines() {
  useEffect(() => {
    useStarStore.getState().load();
    return useStarStore.subscribe((s, prev) => {
      if (!prev.loaded || s.found.length <= prev.found.length) return;
      const last = hasAllStars(s);
      const { first, next, last: whole } = LINES[useLanguageStore.getState().language].stars;
      const { say, wave } = useRobotStore.getState();
      say(last ? whole : fillIn(prev.found.length ? next : first, { n: s.found.length }));
      if (last) wave();
      if (useGameStore.getState().soundOn) chime(last);
    });
  }, []);
}
