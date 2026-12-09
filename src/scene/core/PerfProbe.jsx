'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { perfStats } from '@/scene/core/perfStats';

const SAMPLE_SECONDS = 0.5;

/**
 * Accumulates renderer.info across the whole frame (composer passes included)
 * and publishes FPS / draw calls / triangles for the HUD counter.
 * Runs last (priority 1000) so it sees the finished frame.
 */
export function PerfProbe() {
  const getState = useThree((s) => s.get);
  const acc = useRef({ time: 0, frames: 0 });

  useEffect(() => {
    const { gl } = getState();
    gl.info.autoReset = false;
    return () => {
      gl.info.autoReset = true;
    };
  }, [getState]);

  useFrame((state, delta) => {
    const info = state.gl.info;
    perfStats.calls = info.render.calls;
    perfStats.triangles = info.render.triangles;
    info.reset();
    const a = acc.current;
    a.time += delta;
    a.frames += 1;
    if (a.time >= SAMPLE_SECONDS) {
      perfStats.fps = Math.round(a.frames / a.time);
      perfStats.frameMs = (a.time / a.frames) * 1000;
      a.time = 0;
      a.frames = 0;
    }
  }, 1000);

  return null;
}
