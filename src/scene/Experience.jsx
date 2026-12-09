'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useFocusRaycast } from '@/hooks/useFocusRaycast';
import { Environment } from '@/scene/Environment';
import { ExhibitsManager } from '@/scene/Exhibits/ExhibitsManager';
import { Lighting } from '@/scene/Lighting';
import { CameraController } from '@/scene/Player/CameraController';
import { Player } from '@/scene/Player/Player';
import { PostProcessing } from '@/scene/PostProcessing';
import { GalleryRoom } from '@/scene/Room/GalleryRoom';
import { VolumetricSunbeams } from '@/scene/VolumetricSunbeams';

function FocusRaycastRunner() {
  useFocusRaycast();
  return null;
}

function SnapSettleController() {
  const { setFrameloop, invalidate } = useThree();
  const framesRef = useRef(0);

  useFrame(() => {
    framesRef.current += 1;
    if (framesRef.current === 4) {
      setFrameloop('demand');
      invalidate();
    }
  });
  return null;
}

export default function Experience() {
  const playerBodyRef = useRef(null);
  const [maxDpr, setMaxDpr] = useState(SCENE_CONFIG.dpr[1]);
  const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
  const isSnapMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).has('snap');

  return (
    <Canvas
      shadows
      style={{ width: '100%', height: '100%', display: 'block' }}
      dpr={isSnapMode ? 1 : [SCENE_CONFIG.dpr[0], maxDpr]}
      camera={{
        position: [sx, sy + PLAYER_CONFIG.eyeHeightOffset, sz],
        fov: SCENE_CONFIG.cameraFov,
        near: SCENE_CONFIG.cameraNear,
        far: SCENE_CONFIG.cameraFar,
      }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: isSnapMode,
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: SCENE_CONFIG.toneMappingExposure,
      }}
      onCreated={({ gl }) => {
        gl.domElement.setAttribute('data-gallery-canvas', 'true');
      }}
    >
      <PerformanceMonitor
        onIncline={() => setMaxDpr(SCENE_CONFIG.dpr[1])}
        onDecline={() => setMaxDpr(1.25)}
      />
      <AdaptiveDpr pixelated={false} />

      <Lighting />

      <Suspense fallback={null}>
        <Environment />
        <Physics gravity={PLAYER_CONFIG.gravity}>
          <GalleryRoom />
          <ExhibitsManager />
          <Player bodyRef={playerBodyRef} />
        </Physics>

        <VolumetricSunbeams />
        <CameraController bodyRef={playerBodyRef} />
        <FocusRaycastRunner />
        <PostProcessing />
        {isSnapMode && <SnapSettleController />}
      </Suspense>
    </Canvas>
  );
}
