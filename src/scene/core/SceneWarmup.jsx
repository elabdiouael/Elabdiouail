'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useGameStore } from '@/store/useGameStore';
import { capAlbedo } from '@/utils/capAlbedo';

/**
 * Mounted inside <Suspense> so it runs only once every HDRI, texture and model
 * has resolved. Compiles all material programs up-front (async, off the main
 * thread where KHR_parallel_shader_compile exists) and renders one frame, so the
 * first walk-in frame never freezes. Every lit material's albedo is capped to a
 * physical matte white first. Then flags the scene as ready for the UI.
 */
export function SceneWarmup() {
  const get = useThree((s) => s.get);

  useEffect(() => {
    let cancelled = false;
    const { gl, scene, camera, invalidate } = get();
    const finish = () => {
      if (cancelled) return;
      gl.shadowMap.needsUpdate = true;
      invalidate();
      requestAnimationFrame(() => {
        if (!cancelled) useGameStore.getState().setSceneReady(true);
      });
    };
    capAlbedo(scene, SCENE_CONFIG.albedoCap);
    const compile = gl.compileAsync ? gl.compileAsync(scene, camera) : Promise.resolve(gl.compile(scene, camera));
    compile.then(finish, finish);
    return () => {
      cancelled = true;
    };
  }, [get]);

  return null;
}
