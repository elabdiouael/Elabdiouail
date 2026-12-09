'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

export function Lighting() {
  const { lighting, colors, desk } = SCENE_CONFIG;

  return (
    <>
      {/* Subtle baseline fill so architectural corners retain authentic depth */}
      <ambientLight
        intensity={lighting.ambientIntensity}
        color={colors.skyLightColor}
      />

      {/* Cool Mediterranean sky bounce paired with warm terracotta/oak floor bounce */}
      <hemisphereLight
        skyColor="#e2eefb"
        groundColor={colors.groundBounceColor}
        intensity={lighting.hemisphereIntensity}
      />

      {/* Golden-Hour 5200K Mediterranean Directional Sunlight (2048 PCFSoft, calibrated bias) */}
      <directionalLight
        position={lighting.directionalPosition}
        intensity={lighting.directionalIntensity}
        color={colors.sunColor}
        castShadow
        shadow-mapSize-width={lighting.shadowMapSize}
        shadow-mapSize-height={lighting.shadowMapSize}
        shadow-camera-near={lighting.shadowCameraNear}
        shadow-camera-far={lighting.shadowCameraFar}
        shadow-camera-left={-lighting.shadowCameraBounds}
        shadow-camera-right={lighting.shadowCameraBounds}
        shadow-camera-top={lighting.shadowCameraBounds}
        shadow-camera-bottom={-lighting.shadowCameraBounds}
        shadow-bias={lighting.shadowBias}
        shadow-normalBias={lighting.shadowNormalBias}
      />

      {/* Warm 2700K Practical Light: Atrium Sputnik Chandelier */}
      <pointLight
        position={[0.5, 4.7, 0.8]}
        intensity={lighting.chandelierIntensity}
        color="#ffdba6"
        distance={16}
        decay={1.8}
      />

      {/* Warm 2700K Practical Light: Corner Sedari Moroccan Brass Lamp */}
      <pointLight
        position={[-4.8, 1.05, 11.15]}
        intensity={lighting.salonLampIntensity}
        color="#ffcf8c"
        distance={8.5}
        decay={2.0}
      />
      <pointLight
        position={[4.8, 1.05, 11.15]}
        intensity={lighting.salonLampIntensity}
        color="#ffcf8c"
        distance={8.5}
        decay={2.0}
      />

      {/* Warm 2700K Practical Light: Architect's Brass Dome Desk Lamp Pool */}
      <pointLight
        position={[
          desk.position[0] - 0.64,
          desk.plinthHeight + desk.pedestalHeight + desk.topSlabThickness + 0.28,
          desk.position[2] - 0.18,
        ]}
        intensity={lighting.deskLampIntensity}
        color="#ffd394"
        distance={4.5}
        decay={2.0}
      />

      {/* Warm Subtle Soffit Fill Under Mezzanine Kitchenette */}
      <pointLight
        position={[2.2, 2.35, -9.4]}
        intensity={1.1}
        color="#ffddb0"
        distance={9.5}
        decay={1.9}
      />
    </>
  );
}
