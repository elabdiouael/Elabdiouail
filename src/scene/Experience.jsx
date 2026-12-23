'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { AutoQuality } from '@/scene/core/AutoQuality';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { bootPreset } from '@/lib/bootPreset';
import { usePresetDpr } from '@/hooks/usePresetDpr';
import { BakedLighting } from '@/baking/BakedLighting';
import { useFocusRaycast } from '@/hooks/useFocusRaycast';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { TextureUpgrader } from '@/scene/assets/TextureUpgrader';
import { reportAssetProgress } from '@/scene/core/assetProgress';
import { ContextGuard } from '@/scene/core/ContextGuard';
import { preloadArchvizModels } from '@/scene/assets/useArchvizModel';
import { Environment } from '@/scene/Environment';
import { AtmosphereLayer } from '@/scene/AtmosphereLayer';
import { LightingRig } from '@/scene/lighting/LightingRig';
import { preloadPBRTextures } from '@/scene/materials/usePBRTextureSet';
import { MuseumScene } from '@/scene/MuseumScene';
import { PerfProbe } from '@/scene/core/PerfProbe';
import { PhotoCapture } from '@/scene/core/PhotoCapture';
import { PoseTracker } from '@/scene/core/PoseTracker';
import { ProbeExporter } from '@/scene/core/ProbeExporter';
import { SnapController } from '@/scene/core/SnapController';
import { SceneWarmup } from '@/scene/core/SceneWarmup';
import { StaticShadowBaker } from '@/scene/core/StaticShadowBaker';
import { CameraController } from '@/scene/Player/CameraController';
import { Player } from '@/scene/Player/Player';
import { AvatarRig } from '@/scene/Player/AvatarRig';
import { SeatGaze } from '@/scene/interactions/SeatGaze';
import { RobotCompanion } from '@/scene/robot/RobotCompanion';
import { SpatialAudio } from '@/scene/audio/SpatialAudio';
import { PostProcessing } from '@/scene/postprocessing/PostProcessing';
import { useGameStore } from '@/store/useGameStore';

// Start downloading at once, before React has mounted the scene, and report real progress.
reportAssetProgress();
preloadPBRTextures();
preloadArchvizModels();

function FocusRaycastRunner() {
  useFocusRaycast();
  return null;
}

export default function Experience() {
  const playerBodyRef = useRef(null);
  const quality = useQualityPreset();
  const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
  const isSnapMode =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('snap');
  const maxDpr = usePresetDpr(quality);
  const sceneReady = useGameStore((s) => s.sceneReady);

  return (
    <Canvas
      // SceneWarmup prepares everything first: drawing earlier would compile it all in one frozen frame.
      frameloop={sceneReady ? 'always' : 'never'}
      shadows={{ type: THREE.PCFShadowMap }}
      style={{ width: '100%', height: '100%', display: 'block' }}
      dpr={isSnapMode ? 1 : maxDpr}
      camera={{
        position: [sx, sy + PLAYER_CONFIG.eyeHeightOffset, sz],
        fov: SCENE_CONFIG.cameraFov,
        near: SCENE_CONFIG.cameraNear,
        far: SCENE_CONFIG.cameraFar,
      }}
      gl={{
        antialias: !bootPreset().composer, // with post-processing, SMAA does it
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
      {!isSnapMode && <AutoQuality maxDpr={maxDpr} />}
      <ContextGuard />
      <TextureUpgrader />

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
        <RobotCompanion />
        <PostProcessing />
        <StaticShadowBaker />
        <SceneWarmup />
        <PerfProbe />
        <PhotoCapture />
        <PoseTracker />
        {isSnapMode && <SnapController />}
        {isSnapMode && <ProbeExporter />}
      </Suspense>
    </Canvas>
  );
}
