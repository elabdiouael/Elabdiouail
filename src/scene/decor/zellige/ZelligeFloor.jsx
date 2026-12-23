'use client';

import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { ZELLIGE } from '@/config/zellige.config';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { onVisitorEvent } from '@/lib/visitorEvents';
import { visitorPose } from '@/lib/visitorPose';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { useJourneyStore } from '@/store/useJourneyStore';
import { buildMedallion } from './buildMedallion';
import { createMedallionMaterial } from './medallionMaterial';

const { center, radius, zone, host, ripple } = ZELLIGE.floor;
const STOPS = TOUR_STOPS.length;
/** Steps farther than this from the medallion no longer stir it. */
const REACH = radius + ripple.width * 2;

/**
 * The atrium's zellige medallion: every footstep sends a wave through its tiles, and one
 * star turns to gold for each exhibit the visitor has seen.
 */
export function ZelligeFloor() {
  const reduced = useReducedMotionRef();
  const geometry = useMemo(() => buildMedallion(STOPS), []);
  const medallion = useMemo(() => createMedallionMaterial(STOPS), []);
  useEffect(() => () => { geometry.dispose(); medallion.material.dispose(); }, [geometry, medallion]);

  useEffect(() => {
    const offStep = onVisitorEvent('footstep', ({ intensity = 1 }) => {
      const { x, z } = visitorPose;
      const near = Math.hypot(x - center[0], z - center[1]) < REACH;
      if (near && !reduced.current) medallion.wave(x, z, ripple.step * Math.min(1.5, intensity));
    });
    const offArrival = onVisitorEvent('arrive', () => { if (!reduced.current) medallion.wave(...center, ripple.star); });
    const offJourney = useJourneyStore.subscribe(({ seen }, prev) => {
      if (seen === prev.seen || reduced.current) return;
      const done = seen.length === STOPS;
      const waves = done ? ripple.finaleWaves : 1;
      for (let i = 0; i < waves; i += 1) medallion.wave(...center, done ? ripple.finale : ripple.star, i * ripple.finaleGap);
    });
    return () => {
      offStep();
      offArrival();
      offJourney();
    };
  }, [medallion, reduced]);

  useFrame((_, delta) => {
    medallion.tick(delta, useJourneyStore.getState().seen.map((id) => TOUR_STOPS.findIndex((stop) => stop.id === id)));
  });

  return (
    <ZoneGroup at={center}>
      <mesh geometry={geometry} material={medallion.material} userData={{ lightmapHost: host, probeZone: zone }} receiveShadow raycast={() => null} />
    </ZoneGroup>
  );
}
