'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { SEATS } from './seatRegistry';

const forward = new THREE.Vector3();
const toSeat = new THREE.Vector3();

/**
 * Center-screen gaze test against the seat anchors (throttled): the closest
 * seat within reach whose cushion lies near the view ray becomes gazeSeatId,
 * which drives the "[E] Sit & Relax" prompt.
 */
export function SeatGaze() {
  const last = useRef(0);

  useFrame(({ camera, clock }) => {
    const cfg = VISITOR_CONFIG.seat;
    const now = clock.elapsedTime * 1000;
    if (now - last.current < cfg.gazeIntervalMs) return;
    last.current = now;

    const { phase, isClassicView } = useGameStore.getState();
    const visitor = useVisitorStore.getState();
    if (phase !== 'explore' || isClassicView || visitor.seatId) {
      visitor.setGazeSeat(null);
      return;
    }
    camera.getWorldDirection(forward);
    let best = null;
    let bestDist = Infinity;
    SEATS.forEach((seat) => {
      toSeat.set(seat.center[0], seat.center[1], seat.center[2]).sub(camera.position);
      const along = toSeat.dot(forward);
      if (along <= 0 || along > cfg.maxDistance) return;
      const off = Math.sqrt(Math.max(0, toSeat.lengthSq() - along * along));
      if (off < cfg.gazeRadius && along < bestDist) {
        best = seat.id;
        bestDist = along;
      }
    });
    visitor.setGazeSeat(best);
  });

  return null;
}
