'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CINEMA } from '@/config/cinema.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { CINEMA_PROJECTS } from '@/scene/interactions/seatRegistry';
import { hasLiveVideo } from '@/scene/exhibits/videoExhibitManager';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { TOUR_STOPS } from '@/data/exhibitRegistry';

/**
 * Runs the hero screen's programme: the next film every few seconds while someone is
 * in the hall and has not picked one, and the matching film during the guided tour.
 */
export function CinemaProgramme() {
  const reduced = useReducedMotionRef();
  const state = useRef({ index: 0, time: 0 });
  useFrame(({ camera }, delta) => {
    const visitor = useVisitorStore.getState();
    const { phase, tourIndex } = useGameStore.getState();
    const s = state.current;
    if (phase === 'tour') {
      if (TOUR_STOPS[tourIndex]?.hero) visitor.showFilm(CINEMA_PROJECTS.findIndex((p) => p.id === TOUR_STOPS[tourIndex].id));
      return;
    }
    if (s.index !== visitor.cinemaIndex) {
      s.index = visitor.cinemaIndex;
      s.time = 0;
    }
    const idle = !CINEMA.autoAdvanceSeconds || reduced.current || visitor.cinemaChosen || phase !== 'explore';
    if (idle || zoneAt(camera.position.x, camera.position.z) !== 'auditorium' || hasLiveVideo(CINEMA_PROJECTS[visitor.cinemaIndex].id)) return;
    s.time += delta;
    if (s.time >= CINEMA.autoAdvanceSeconds) visitor.showFilm((visitor.cinemaIndex + 1) % CINEMA_PROJECTS.length);
  });
  return null;
}
