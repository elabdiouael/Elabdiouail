'use client';

import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { tierIncluded } from '@/config/quality.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { moodState } from '@/lib/moodState';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

let uniformsReady = false;
function ensureRectAreaUniforms() {
  if (uniformsReady) return;
  RectAreaLightUniformsLib.init();
  uniformsReady = true;
}

function Panel({ pos, normal, size, intensity, color }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    // RectAreaLight emits along its local -Z: aim it into the room.
    ref.current?.lookAt(pos[0] + normal[0], pos[1] + normal[1], pos[2] + normal[2]);
  }, [pos, normal]);
  // Sky-bounce panels follow the time-of-day (dim at night).
  useFrame(() => {
    if (ref.current) ref.current.intensity = intensity * moodState.hemiK;
  });
  return <rectAreaLight ref={ref} position={pos} width={size[0]} height={size[1]} intensity={intensity} color={color} />;
}

/** Soft ~6200K sky-bounce panels at the skylight and glazing + a warm floor bounce (tiered by preset; the lightmaps replace them in baked mode). */
export function PortalLights() {
  const { portalTier } = useQualityPreset();
  const { portals } = LIGHTING_CONFIG;
  const baked = useLightingStore(selectBakedActive);
  if (baked) return null;
  ensureRectAreaUniforms();
  return (
    <group>
      {portals.panels
        .filter((p) => tierIncluded(portalTier, p.tier))
        .map(({ key, ...panel }) => (
          <Panel key={key} {...panel} intensity={panel.intensity} color={panel.color || portals.color} />
        ))}
    </group>
  );
}
