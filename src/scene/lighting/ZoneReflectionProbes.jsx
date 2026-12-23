'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useBakedScale } from '@/baking/useBakedScale';
import { bootPreset } from '@/lib/bootPreset';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { moodState } from '@/lib/moodState';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useGameStore } from '@/store/useGameStore';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';
import { environmentMap } from './environmentMap';
import { probeQueue, requestProbeRefresh } from './probeRequest';
import { bindFloorProbes, createProbeRig, PROBE_ZONES, ROOM_PROBES } from './roomProbes';

/** `dip` = share of the IBL kept in the middle of a room change. */
const DIP = 0.55;

/**
 * The room the visitor stands in drives scene.environment through its own probe
 * (captured by SceneWarmup), so dark rooms never reflect the bright atrium. A change
 * of room dips the IBL, swaps the probe and fades back in. Lighting changes re-capture
 * the probes one room at a time.
 */
export function ZoneReflectionProbes() {
  const baked = useLightingStore(selectBakedActive);
  const envScale = useBakedScale('environment');
  const get = useThree((s) => s.get);
  const state = useRef({ current: null, fade: 1, rig: null, wait: 0, mood: false, baked: null });

  useEffect(() => () => state.current.rig?.dispose(), []);

  useFrame(({ camera, scene }, delta) => {
    const st = state.current;
    const cfg = LIGHTING_CONFIG.probes;
    const mode = baked ? 'baked' : 'realtime';
    if (!useGameStore.getState().sceneReady) return;

    // Baked probes keep their light; the mood only scales them (below).
    const live = bootPreset().probes === 'live';
    // Re-capture once a mood has settled or the lighting mode has changed.
    if (live && ((st.mood && !moodState.fading) || (st.baked !== null && st.baked !== baked))) requestProbeRefresh(PROBE_ZONES);
    st.mood = moodState.fading;
    st.baked = baked;
    st.wait -= 1;
    if (probeQueue.length && st.wait <= 0) {
      const { gl } = get();
      st.rig ??= createProbeRig(gl, scene);
      st.rig.capture(probeQueue.shift());
      bindFloorProbes(scene);
      st.wait = cfg.refreshEvery;
    }

    const zone = zoneAt(camera.position.x, camera.position.z);
    const desired = zone ? (cfg.zones[mode].includes(zone) && ROOM_PROBES[zone].target ? zone : 'hdri') : st.current ?? 'hdri';
    st.current ??= desired;
    const step = delta / Math.max(0.05, cfg.fadeSeconds / 2);
    if (desired !== st.current) {
      st.fade = Math.max(0, st.fade - step);
      if (st.fade === 0) st.current = desired;
    } else {
      st.fade = Math.min(1, st.fade + step);
    }
    const probe = ROOM_PROBES[st.current]?.target;
    const { environment: env } = LIGHTING_CONFIG;
    const base = probe ? cfg.zoneIntensity[mode][st.current] ?? cfg.intensity[mode] : env.intensity * moodState.envK;
    scene.environment = probe ? probe.texture : environmentMap.texture;
    // Probes are captured in world space; only the HDRI is turned to match the sun.
    scene.environmentRotation.set(0, probe ? 0 : env.rotationY, 0);
    scene.environmentIntensity = base * envScale * (DIP + (1 - DIP) * st.fade) * (probe && (!baked || !live) ? moodState.envK : 1);
  });

  return null;
}
