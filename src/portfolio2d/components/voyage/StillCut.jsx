'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';

/** For visitors who asked for less motion: no flight, the picture softly fades into the next world. */
export function StillCut() {
  const shown = useRef(1);
  useFrame(({ gl }, delta) => {
    const goal = Math.round(stageState.goal);
    const away = goal !== stageState.stop;
    shown.current = THREE.MathUtils.clamp(shown.current + ((away ? -1 : 1) * delta) / VOYAGE.stillFade, 0, 1);
    if (away && shown.current === 0) stageState.stop = goal;
    gl.domElement.style.opacity = shown.current.toFixed(3);
  }, -3);
  return null;
}
