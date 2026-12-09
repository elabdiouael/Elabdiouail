'use client';

import { useEffect, useRef } from 'react';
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
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { PortfolioTablet } from '@/scene/props/PortfolioTablet';
import { useGameStore } from '@/store/useGameStore';

export function CenterDesk() {
  const { desk, colors, floorLayers, props } = SCENE_CONFIG;
  const isFocused = useGameStore((s) => s.focusedId === ABOUT_EXHIBIT.id);

  const hitMeshRef = useRef(null);
  const trimMaterialRef = useRef(null);


  useEffect(() => {
    const mesh = hitMeshRef.current;
    registerExhibitMesh(ABOUT_EXHIBIT.id, mesh);
    return () => {
      unregisterExhibitMesh(ABOUT_EXHIBIT.id, mesh);
    };
  }, []);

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
          <PBRMaterial slot="tadelakt" color={colors.deskBody} normalScale={0.5} roughness={0.9} />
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
          <PBRMaterial slot="cedar" repeat={[1.1, 0.7]} roughness={0.65} />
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

      {/* Real scanned glazed ceramic vase + stacked reference books */}
      <ArchvizModel slot="vaseCeramic" height={props.deskVaseHeight} position={[0.66, surfaceY, -0.2]} />
      <ArchvizModel slot="booksShort" height={props.deskBooksHeight} position={[0.58, surfaceY, 0.3]} rotation={[0, -Math.PI / 2 + 0.08, 0]} />

      <PortfolioTablet
        ref={trimMaterialRef}
        position={[-0.02, placardY + 0.025, 0.08]}
        isFocused={isFocused}
      />
    </group>
  );
}
