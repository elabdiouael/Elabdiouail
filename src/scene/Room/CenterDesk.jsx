'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ABOUT_EXHIBIT } from '@/data/projects';
import {
  registerExhibitMesh,
  unregisterExhibitMesh,
} from '@/hooks/useFocusRaycast';
import {
  getTadelaktPBR,
  getWoodPBR,
} from '@/lib/createPBRMaterials';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';
import { createCeramicVaseGeometry } from '@/lib/createSculptedGeometries';
import { useGameStore } from '@/store/useGameStore';

export function CenterDesk() {
  const { desk, colors, floorLayers } = SCENE_CONFIG;
  const isFocused = useGameStore((s) => s.focusedId === ABOUT_EXHIBIT.id);

  const hitMeshRef = useRef(null);
  const trimMaterialRef = useRef(null);
  const walnutPBR = useMemo(() => getWoodPBR(0.28, 1.0, true), []);
  const tadelaktPBR = useMemo(() => getTadelaktPBR(2, 1), []);
  const vaseGeometry = useMemo(() => createCeramicVaseGeometry(), []);

  const placardTexture = useMemo(
    () =>
      createPlaceholderTexture({
        title: ABOUT_EXHIBIT.title,
        category: ABOUT_EXHIBIT.category,
        year: 'RESIDENCE & STUDIO',
        techStack: ['CURATOR DOSSIER', 'PRESS E TO CONNECT'],
        accentColor: ABOUT_EXHIBIT.accentColor,
        videoUrl: null,
      }),
    []
  );

  useEffect(() => {
    const mesh = hitMeshRef.current;
    registerExhibitMesh(ABOUT_EXHIBIT.id, mesh);
    return () => {
      unregisterExhibitMesh(ABOUT_EXHIBIT.id, mesh);
    };
  }, []);

  useEffect(() => {
    return () => {
      vaseGeometry.dispose();
      if (placardTexture) placardTexture.dispose();
    };
  }, [vaseGeometry, placardTexture]);

  useFrame((_, delta) => {
    const mat = trimMaterialRef.current;
    if (!mat) return;
    const focusedNow = useGameStore.getState().focusedId === ABOUT_EXHIBIT.id;
    const target = focusedNow
      ? INTERACTION_CONFIG.frameEmissiveFocused
      : INTERACTION_CONFIG.frameEmissiveIdle;
    mat.emissiveIntensity = THREE.MathUtils.damp(
      mat.emissiveIntensity,
      target,
      INTERACTION_CONFIG.emissiveLerpSpeed,
      delta
    );
  });

  const topY = desk.plinthHeight + desk.pedestalHeight;
  const surfaceY = topY + desk.topSlabThickness;
  const placardY = surfaceY + desk.placardHeight;

  return (
    <group
      position={[desk.position[0], floorLayers.stoneTopY, desk.position[2]]}
      rotation={desk.rotation}
    >
      <RigidBody type="fixed" friction={0} restitution={0}>
        {/* Recessed Dark-Bronze Shadow Base Plinth */}
        <mesh position={[0, desk.plinthHeight / 2, 0]} receiveShadow castShadow>
          <boxGeometry
            args={[desk.pedestalWidth - 0.12, desk.plinthHeight, desk.pedestalDepth - 0.12]}
          />
          <meshStandardMaterial color={colors.darkBronze} metalness={0.75} roughness={0.32} />
        </mesh>

        {/* Hand-Troweled Tadelakt Sculpted Desk Body */}
        <RoundedBox
          ref={hitMeshRef}
          args={[desk.pedestalWidth, desk.pedestalHeight, desk.pedestalDepth]}
          radius={0.04}
          smoothness={2}
          position={[0, desk.plinthHeight + desk.pedestalHeight / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={tadelaktPBR.map || null}
            normalMap={tadelaktPBR.normalMap || null}
            normalScale={[0.45, 0.45]}
            roughnessMap={tadelaktPBR.roughnessMap || null}
            color={colors.deskBody}
            roughness={1.0}
          />
        </RoundedBox>

        {/* Beveled Oiled Walnut Overhanging Countertop */}
        <RoundedBox
          args={[
            desk.pedestalWidth + 0.16,
            desk.topSlabThickness,
            desk.pedestalDepth + 0.14,
          ]}
          radius={0.022}
          smoothness={2}
          position={[0, topY + desk.topSlabThickness / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={walnutPBR.map || null}
            normalMap={walnutPBR.normalMap || null}
            normalScale={[0.45, 0.45]}
            roughnessMap={walnutPBR.roughnessMap || null}
            roughness={0.95}
          />
        </RoundedBox>
      </RigidBody>

      {/* Detailed Architect's Brushed Brass Dome Lamp (Stepped Base + Turned Stem + Inner Reflector + Bulb) */}
      <group position={[-0.64, surfaceY, -0.18]}>
        <mesh position={[0, 0.015, 0]} castShadow>
          <cylinderGeometry args={[0.115, 0.128, 0.03, 24]} />
          <meshStandardMaterial color={colors.brass} metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.038, 0]}>
          <cylinderGeometry args={[0.075, 0.095, 0.018, 20]} />
          <meshStandardMaterial color={colors.brass} metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.014, 0.017, 0.32, 14]} />
          <meshStandardMaterial color={colors.brass} metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Outer Brushed Brass Dome */}
        <mesh position={[0, 0.36, 0]} castShadow>
          <sphereGeometry args={[0.165, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial
            color={colors.brass}
            metalness={0.88}
            roughness={0.2}
            side={THREE.FrontSide}
          />
        </mesh>
        {/* Warm Inner Brass Reflector Lining */}
        <mesh position={[0, 0.358, 0]}>
          <sphereGeometry args={[0.158, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial
            color="#ffe6b0"
            emissive="#ffca78"
            emissiveIntensity={1.2}
            side={THREE.BackSide}
          />
        </mesh>
        {/* Luminous Warm Filament Bulb */}
        <mesh position={[0, 0.33, 0]}>
          <sphereGeometry args={[0.036, 14, 14]} />
          <meshStandardMaterial
            color="#fff9e8"
            emissive="#ffda94"
            emissiveIntensity={2.8}
          />
        </mesh>
      </group>

      {/* Sculpted Glazed Moroccan Ceramic Amphora Vase (Replaces Primitive Green Cone!) */}
      <mesh
        geometry={vaseGeometry}
        position={[0.66, surfaceY, -0.18]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#0e5b47"
          roughness={0.14}
          metalness={0.05}
          clearcoat={0.95}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Framed Beveled Portfolio Centerpiece Display with Glass Cover */}
      <group
        position={[-0.02, placardY + 0.025, 0.08]}
        rotation={[desk.placardTilt, 0, 0]}
      >
        <RoundedBox
          args={[desk.placardWidth, desk.placardHeight, desk.placardDepth]}
          radius={0.012}
          smoothness={2}
          castShadow
        >
          <meshStandardMaterial
            ref={trimMaterialRef}
            color={isFocused ? colors.accentBlue : colors.darkBronze}
            emissive={colors.accentBlue}
            emissiveIntensity={0}
            roughness={0.3}
            metalness={0.72}
          />
        </RoundedBox>

        {/* Crisp Archival Display Surface */}
        <mesh
          position={[0, desk.placardHeight / 2 + 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[desk.placardWidth - 0.06, desk.placardDepth - 0.06]} />
          <meshStandardMaterial
            map={placardTexture || null}
            emissiveMap={placardTexture || null}
            emissive="#ffffff"
            emissiveIntensity={0.08}
            roughness={0.35}
          />
        </mesh>

        {/* Subtle Clearcoated Anti-Reflective Glass Screen Sheet */}
        <mesh
          position={[0, desk.placardHeight / 2 + 0.0045, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[desk.placardWidth - 0.05, desk.placardDepth - 0.05]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.04}
            roughness={0.05}
            clearcoat={0.85}
            reflectivity={0.6}
          />
        </mesh>
      </group>
    </group>
  );
}
