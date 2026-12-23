'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { moodState } from '@/lib/moodState';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';
import { seatContextNow } from '@/scene/interactions/seatContext';

const forward = new THREE.Vector3();

/** Target exposure multiplier for where the visitor stands, looks and sits. */
function targetFactor(camera, apertures) {
  const { adaptation: a } = LIGHTING_CONFIG;
  const zone = zoneAt(camera.position.x, camera.position.z);
  let f = (zone && a.zones[zone]) || 1;
  camera.getWorldDirection(forward);
  apertures.forEach((ap) => {
    if (ap.zone !== zone) return;
    const w = Math.max(0, forward.dot(ap.dir)) ** ap.sharpness;
    f *= 1 + (ap.factor - 1) * w;
  });
  const seat = seatContextNow();
  if (seat?.context && a.seated[seat.context]) f *= a.seated[seat.context];
  return f;
}

/**
 * Physical eye adaptation: renderer.toneMappingExposure (read once by the AgX
 * ToneMapping effect) eases toward the target, faster toward light than dark.
 */
export function EyeAdaptation() {
  const apertures = useMemo(
    () => LIGHTING_CONFIG.adaptation.apertures.map((ap) => ({ ...ap, dir: new THREE.Vector3(...ap.dir).normalize() })),
    []
  );
  useFrame(({ gl, camera }, delta) => {
    const { adaptation: a, renderer } = LIGHTING_CONFIG;
    const target = renderer.exposure * targetFactor(camera, apertures) * (selectBakedActive(useLightingStore.getState()) ? moodState.bakedExposureK : moodState.exposureK);
    const current = gl.toneMappingExposure;
    const rate = target < current ? a.rateToBright : a.rateToDark;
    gl.toneMappingExposure = current + (target - current) * (1 - Math.exp(-rate * Math.min(delta, 0.1)));
  });
  return null;
}
