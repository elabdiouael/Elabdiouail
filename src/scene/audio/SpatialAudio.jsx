'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { playInspectClick, playLeatherCreak } from '@/lib/audio/foley';
import { playFootstep, surfaceAt } from '@/lib/audio/footsteps';
import { updateAmbience } from '@/lib/audio/zoneAmbience';
import { onVisitorEvent } from '@/lib/visitorEvents';
import { CINEMA_PROJECTS } from '@/scene/interactions/seatRegistry';
import { seatContextNow } from '@/scene/interactions/seatContext';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';

const TICK_SECONDS = 0.1;
const forward = new THREE.Vector3();

/**
 * Spatial audio driver: surface-aware footsteps on the head-bob strike,
 * leather foley on sit / stand, a click when an exhibit opens, and the room
 * ambience + listener pose ten times a second. Silent while sound is off (M).
 */
export function SpatialAudio() {
  const getState = useThree((s) => s.get);
  const tick = useRef(0);

  useEffect(() => {
    const soundOn = () => useGameStore.getState().soundOn;
    const offStep = onVisitorEvent('footstep', ({ intensity }) => {
      if (!soundOn()) return;
      const { camera } = getState();
      playFootstep(surfaceAt(camera.position.x, camera.position.z), intensity);
    });
    const offSit = onVisitorEvent('sit', () => soundOn() && playLeatherCreak(true));
    const offStand = onVisitorEvent('stand', () => soundOn() && playLeatherCreak(false));
    const offInspect = useGameStore.subscribe((s, prev) => {
      if (s.inspectId && s.inspectId !== prev.inspectId && s.soundOn) playInspectClick();
    });
    return () => {
      offStep();
      offSit();
      offStand();
      offInspect();
    };
  }, [getState]);

  useFrame(({ camera }, delta) => {
    tick.current += delta;
    if (tick.current < TICK_SECONDS) return;
    tick.current = 0;
    const seat = seatContextNow();
    const project = seat?.context === 'cinema' ? CINEMA_PROJECTS[useVisitorStore.getState().cinemaIndex] : null;
    camera.getWorldDirection(forward);
    updateAmbience({
      on: useGameStore.getState().soundOn,
      zone: zoneAt(camera.position.x, camera.position.z),
      seatContext: seat?.context,
      focus: project?.position || null,
      position: [camera.position.x, camera.position.y, camera.position.z],
      forward: [forward.x, forward.y, forward.z],
    });
  });

  return null;
}
