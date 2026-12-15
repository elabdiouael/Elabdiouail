'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import { AutoQuality } from '@/scene/core/AutoQuality';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { QUALITY_CONFIG } from '@/config/quality.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { BakedLighting } from '@/baking/BakedLighting';
import { useFocusRaycast } from '@/hooks/useFocusRaycast';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { preloadArchvizModels } from '@/scene/assets/useArchvizModel';
import { Environment } from '@/scene/Environment';
import { AtmosphereLayer } from '@/scene/AtmosphereLayer';
import { LightingRig } from '@/scene/lighting/LightingRig';
import { preloadPBRTextures } from '@/scene/materials/usePBRTextureSet';
import { MuseumScene } from '@/scene/MuseumScene';
import { PerfProbe } from '@/scene/core/PerfProbe';
import { PhotoCapture } from '@/scene/core/PhotoCapture';
import { PoseTracker } from '@/scene/core/PoseTracker';
import { SceneWarmup } from '@/scene/core/SceneWarmup';
import { StaticShadowBaker } from '@/scene/core/StaticShadowBaker';
import { CameraController } from '@/scene/Player/CameraController';
import { Player } from '@/scene/Player/Player';
import { AvatarRig } from '@/scene/Player/AvatarRig';
import { SeatGaze } from '@/scene/interactions/SeatGaze';
import { SpatialAudio } from '@/scene/audio/SpatialAudio';
import { PostProcessing } from '@/scene/postprocessing/PostProcessing';

// Start streaming HDRI-independent assets immediately so the loader reports real progress.
preloadPBRTextures();
preloadArchvizModels();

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

function devicePixelCap(maxDpr) {
  const native = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
  return Math.min(native, maxDpr);
}

export default function Experience() {
  const playerBodyRef = useRef(null);
  const quality = useQualityPreset();
  const [degraded, setDegraded] = useState(false);
  const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
  const isSnapMode =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('snap');
  const maxDpr = degraded ? QUALITY_CONFIG.degradedDpr : devicePixelCap(quality.maxDpr);

  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
      dpr={isSnapMode ? 1 : [1, maxDpr]}
      camera={{
        position: [sx, sy + PLAYER_CONFIG.eyeHeightOffset, sz],
        fov: SCENE_CONFIG.cameraFov,
        near: SCENE_CONFIG.cameraNear,
        far: SCENE_CONFIG.cameraFar,
      }}
      gl={{
        antialias: false,
        stencil: false,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: isSnapMode,
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.AgXToneMapping,
        toneMappingExposure: LIGHTING_CONFIG.renderer.exposure,
      }}
      onCreated={({ gl }) => {
        gl.domElement.setAttribute('data-gallery-canvas', 'true');
      }}
    >
      {!isSnapMode && <AutoQuality onDegrade={setDegraded} />}
      <AdaptiveDpr pixelated={false} />

      <LightingRig />

      <Suspense fallback={null}>
        <Environment />
        <Physics gravity={PLAYER_CONFIG.gravity}>
          <MuseumScene />
          <Player bodyRef={playerBodyRef} />
        </Physics>
        <AtmosphereLayer />
        <BakedLighting />

        <CameraController bodyRef={playerBodyRef} />
        <FocusRaycastRunner />
        <SeatGaze />
        <SpatialAudio />
        <AvatarRig bodyRef={playerBodyRef} />
        <PostProcessing />
        <StaticShadowBaker />
        <SceneWarmup />
        <PerfProbe />
        <PhotoCapture />
        <PoseTracker />
        {isSnapMode && <SnapSettleController />}
      </Suspense>
    </Canvas>
  );
}
