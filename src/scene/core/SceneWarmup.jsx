'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { SCENE_CONFIG } from '@/config/scene.config';
import { bindFloorProbes, createProbeRig, disposeRoomProbes, PROBE_ZONES } from '@/scene/lighting/roomProbes';
import { useGameStore } from '@/store/useGameStore';
import { useLightingStore } from '@/store/useLightingStore';
import { capAlbedo } from '@/utils/capAlbedo';

const nextFrame = () => new Promise((resolve) => { requestAnimationFrame(resolve); });

/**
 * Mounted inside <Suspense> so it runs only once every HDRI, texture and model has
 * resolved. Once the lighting is final (lightmaps bound or ruled out) it compiles all
 * programs up-front (async where KHR_parallel_shader_compile exists), captures the
 * room reflection probes, and only then flags the scene as ready, so the first steps
 * through the museum never hitch. Every lit material's albedo is capped to a physical
 * matte white first.
 */
export function SceneWarmup() {
  const get = useThree((s) => s.get);
  const lightingReady = useLightingStore((s) => s.lightingReady);

  useEffect(() => {
    if (!lightingReady) return undefined;
    let cancelled = false;
    const warm = async () => {
      const { gl, scene, camera, invalidate } = get();
      capAlbedo(scene, SCENE_CONFIG.albedoCap);
      await nextFrame(); // lights of the unused mode have unmounted
      if (gl.compileAsync) await gl.compileAsync(scene, camera).catch(() => {});
      if (cancelled) return;
      gl.shadowMap.needsUpdate = true;
      const rig = createProbeRig(gl, scene);
      PROBE_ZONES.forEach((zone) => rig.capture(zone));
      rig.dispose();
      bindFloorProbes(scene);
      invalidate();
      await nextFrame();
      if (cancelled) return;
      gl.domElement.dataset.sceneReady = 'true';
      useGameStore.getState().setSceneReady(true);
    };
    warm();
    return () => {
      cancelled = true;
    };
  }, [get, lightingReady]);
  useEffect(() => disposeRoomProbes, []);

  return null;
}
