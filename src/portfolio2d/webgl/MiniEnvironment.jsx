'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { finePointer } from '../hooks/useMotionPrefs';

/** Procedural studio reflections (no download) — used on touch devices. */
function RoomReflections({ intensity }) {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = intensity;
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose?.();
      pmrem.dispose();
    };
  }, [get, intensity]);
  return null;
}

/**
 * Image-based lighting for the 2D accents: the museum's own daylight HDRI on
 * desktop (shared loader cache, ~6 MB once), a procedural room on touch screens.
 */
export function MiniEnvironment({ intensity = 1 }) {
  if (!finePointer()) return <RoomReflections intensity={intensity} />;
  return <Environment files={ASSETS_CONFIG.hdri} environmentIntensity={intensity} />;
}
