'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useGameStore } from '@/store/useGameStore';

const { frame, colors, materials } = SCENE_CONFIG;

const innerWidth = frame.canvasWidth + frame.matPadding * 2;
const innerHeight = frame.canvasHeight + frame.matPadding * 2;
const outerWidth = innerWidth + frame.borderThickness * 2;
const outerHeight = innerHeight + frame.borderThickness * 2;

const SHARED_TOP_BOTTOM_GEO = new THREE.BoxGeometry(
  outerWidth,
  frame.borderThickness,
  frame.borderDepth
);
const SHARED_SIDE_GEO = new THREE.BoxGeometry(
  frame.borderThickness,
  innerHeight,
  frame.borderDepth
);
const SHARED_MAT_GEO = new THREE.BoxGeometry(innerWidth, innerHeight, 0.02);
const SHARED_PLAQUE_GEO = new THREE.BoxGeometry(
  frame.plaqueWidth,
  frame.plaqueHeight,
  frame.plaqueDepth
);

const SHARED_MAT_MATERIAL = new THREE.MeshStandardMaterial({
  color: colors.frameMat,
  roughness: 0.92,
});
const SHARED_PLAQUE_MATERIAL = new THREE.MeshStandardMaterial({
  color: colors.plaque,
  roughness: 0.65,
});

export function FrameBorder({ projectId, accentColor }) {
  const glowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: colors.frameIdle,
        emissive: new THREE.Color(accentColor || colors.accentBlue),
        emissiveIntensity: INTERACTION_CONFIG.frameEmissiveIdle,
        roughness: materials.frameRoughness,
        metalness: materials.frameMetalness,
      }),
    [accentColor]
  );

  const matRef = useRef(glowMaterial);

  useEffect(() => {
    matRef.current = glowMaterial;
    return () => {
      glowMaterial.dispose();
    };
  }, [glowMaterial]);

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const isFocused = useGameStore.getState().focusedId === projectId;
    const targetIntensity = isFocused
      ? INTERACTION_CONFIG.frameEmissiveFocused
      : INTERACTION_CONFIG.frameEmissiveIdle;

    mat.emissiveIntensity = THREE.MathUtils.damp(
      mat.emissiveIntensity,
      targetIntensity,
      INTERACTION_CONFIG.emissiveLerpSpeed,
      delta
    );
  });

  const halfY = innerHeight / 2 + frame.borderThickness / 2;
  const halfX = innerWidth / 2 + frame.borderThickness / 2;
  const borderZ = frame.borderDepth / 2 - 0.02;

  return (
    <group>
      {/* Archival Mat Backing */}
      <mesh
        position={[0, 0, frame.backingOffset]}
        geometry={SHARED_MAT_GEO}
        material={SHARED_MAT_MATERIAL}
        receiveShadow
      />

      {/* 4 Frame Rails Sharing Geometries */}
      <mesh
        position={[0, halfY, borderZ]}
        geometry={SHARED_TOP_BOTTOM_GEO}
        material={glowMaterial}
        castShadow
      />
      <mesh
        position={[0, -halfY, borderZ]}
        geometry={SHARED_TOP_BOTTOM_GEO}
        material={glowMaterial}
        castShadow
      />
      <mesh
        position={[-halfX, 0, borderZ]}
        geometry={SHARED_SIDE_GEO}
        material={glowMaterial}
        castShadow
      />
      <mesh
        position={[halfX, 0, borderZ]}
        geometry={SHARED_SIDE_GEO}
        material={glowMaterial}
        castShadow
      />

      {/* Gallery Wall Label Plaque Below Frame */}
      <mesh
        position={[0, frame.plaqueOffsetY, 0]}
        geometry={SHARED_PLAQUE_GEO}
        material={SHARED_PLAQUE_MATERIAL}
      />
    </group>
  );
}
