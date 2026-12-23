'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { SCENE_CONFIG } from '@/config/scene.config';
import { bootPreset } from '@/lib/bootPreset';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { endBoot } from '@/lib/recovery';
import { captureProbes, loadBakedProbes } from '@/scene/lighting/probeSource';
import { bindFloorProbes, disposeRoomProbes, PROBE_ZONES } from '@/scene/lighting/roomProbes';
import { compileShaders, drawInSlices, gpuDone, toneMapEverything, uploadTextures } from '@/scene/core/warmScene';
import { useBootStore } from '@/store/useBootStore';
import { useGameStore } from '@/store/useGameStore';
import { useLightingStore } from '@/store/useLightingStore';
import { capAlbedo } from '@/utils/capAlbedo';

const FIRST_FRAME = 1 / 60;
const pause = () => new Promise((resolve) => { setTimeout(resolve, 0); });

/**
 * Mounted inside <Suspense>, so it runs once every HDRI, texture and model has resolved.
 * Until it is done the render loop is stopped (Experience), and it prepares the museum
 * step by step: textures, shaders, room reflections, one hidden frame. Only then is the
 * scene flagged ready, so neither the loading page nor the first steps freeze.
 */
export function SceneWarmup() {
  const get = useThree((s) => s.get);
  const lightingReady = useLightingStore((s) => s.lightingReady);

  useEffect(() => {
    if (!lightingReady) return undefined;
    let cancelled = false;
    const { report } = useBootStore.getState();
    const preset = bootPreset();
    const { software } = getDeviceProfile();
    const [firstRoom, ...otherRooms] = PROBE_ZONES;

    const warm = async () => {
      const { gl, scene, camera, advance } = get();
      capAlbedo(scene, SCENE_CONFIG.albedoCap);
      if (!preset.composer) toneMapEverything(scene);
      await pause(); // lights of the unused mode have unmounted
      const steps = [
        () => uploadTextures(gl, scene, (k) => report('shaders', k * 0.2)),
        () => compileShaders(gl, scene, camera, { offscreen: preset.composer, onProgress: (k) => report('shaders', 0.2 + k * 0.8) }),
        () => drawInSlices(gl, scene, camera, { offscreen: preset.composer, inViewOnly: software, onProgress: (k) => report('light', k * 0.4) }),
        () => {
          gl.shadowMap.needsUpdate = true;
          const onProgress = (k) => report('light', 0.4 + k * 0.6);
          return preset.probes === 'baked' ? loadBakedProbes(gl, software ? [firstRoom] : PROBE_ZONES, onProgress) : captureProbes(gl, scene, onProgress);
        },
        () => bindFloorProbes(scene),
        () => advance(FIRST_FRAME),
        () => gpuDone(gl),
      ];
      for (const step of steps) {
        if (cancelled) return;
        await step();
        await pause();
      }
      if (cancelled) return;
      gl.domElement.dataset.sceneReady = 'true';
      endBoot();
      report('ready', 1);
      useGameStore.getState().setSceneReady(true);
      if (!software || preset.probes !== 'baked') return;
      // Without a graphics card each room's reflections take a second: open the doors first.
      await loadBakedProbes(gl, otherRooms);
      if (!cancelled) bindFloorProbes(scene);
    };
    warm();
    return () => {
      cancelled = true;
    };
  }, [get, lightingReady]);
  useEffect(() => disposeRoomProbes, []);

  return null;
}
