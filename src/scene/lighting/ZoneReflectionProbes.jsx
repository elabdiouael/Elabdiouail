'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useBakedScale } from '@/baking/useBakedScale';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { moodState } from '@/lib/moodState';
import { tierIncluded } from '@/config/quality.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { captureZoneProbes } from './zoneProbes';

const CAPTURE_DELAY_FRAMES = 2;

/**
 * Room reflection probes: captured once after loading (after the sun shadow is
 * baked), then the room the visitor stands in drives scene.environment. A
 * switch dips the IBL intensity, swaps the probe and fades back in, so dark
 * rooms never reflect the bright atrium.
 */
export function ZoneReflectionProbes() {
  const { portalTier } = useQualityPreset();
  const enabled = tierIncluded(portalTier, LIGHTING_CONFIG.probes.tier);
  const sceneReady = useGameStore((s) => s.sceneReady);
  const envScale = useBakedScale('environment');
  const get = useThree((s) => s.get);
  const state = useRef({ probes: null, hdri: null, frames: 0, current: null, fade: 1, pending: null });

  useEffect(() => {
    const st = state.current;
    st.frames = 0;
    return () => {
      if (st.hdri) get().scene.environment = st.hdri;
      if (st.probes) Object.values(st.probes).forEach((p) => p.dispose());
      st.probes = null;
      st.current = null;
      st.pending = null;
    };
  }, [enabled, sceneReady, get]);

  useFrame(({ gl, camera, scene }, delta) => {
    const st = state.current;
    const cfg = LIGHTING_CONFIG.probes;
    if (!enabled || !sceneReady) return;
    if (!st.probes) {
      st.frames += 1;
      if (st.frames < CAPTURE_DELAY_FRAMES || !scene.environment) return;
      st.hdri = scene.environment;
      st.probes = captureZoneProbes(gl, scene);
      st.current = st.hdri;
    }
    const zone = zoneAt(camera.position.x, camera.position.z);
    const useProbe = zone && cfg.zones.includes(zone);
    const desired = useProbe ? st.probes[zone]?.texture || st.current : st.hdri;
    if (desired !== st.current && desired !== st.pending) st.pending = desired;
    const step = delta / Math.max(0.05, cfg.fadeSeconds / 2);
    if (st.pending) {
      st.fade = Math.max(0, st.fade - step);
      if (st.fade === 0) {
        st.current = st.pending;
        st.pending = null;
      }
    } else {
      st.fade = Math.min(1, st.fade + step);
    }
    const dip = 0.55 + 0.45 * st.fade;
    const probeZone = st.probes && Object.keys(st.probes).find((k) => st.probes[k].texture === st.current);
    const base = st.current === st.hdri ? LIGHTING_CONFIG.environment.intensity : cfg.zoneIntensity[probeZone] ?? cfg.intensity;
    scene.environment = st.current;
    scene.environmentIntensity = base * envScale * dip * moodState.envK;
  });

  return null;
}
