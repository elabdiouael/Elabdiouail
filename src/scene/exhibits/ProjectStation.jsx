'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { StationPlaque } from '@/scene/exhibits/StationPlaque';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { useScreenTexture } from '@/scene/exhibits/useScreenTexture';
import { useGameStore } from '@/store/useGameStore';

/**
 * Museum-grade video station: ultra-thin anodized bezel, emissive 16:9 screen
 * (canvas preview → live video), reflective cover glass, accent focus strip and
 * the angled description plaque. Origin = wall face at screen-center height.
 */
export function ProjectStation({ exhibit }) {
  const s = SCENE_CONFIG.station;
  const texture = useScreenTexture(exhibit);
  const screenRef = useFocusRegistration(exhibit.id);
  const stripRef = useRef(null);
  const back = exhibit.slats ? s.slats.standoff + s.slats.depth + 0.015 : s.wallGap;
  const front = back + s.depth;

  useFrame((_, delta) => {
    const mat = stripRef.current;
    if (!mat) return;
    const focused = useGameStore.getState().focusedId === exhibit.id;
    const target = focused ? 2.4 : 0.35;
    mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, target, INTERACTION_CONFIG.emissiveLerpSpeed, delta);
  });

  return (
    <group position={exhibit.position} rotation={exhibit.rotation}>
      <mesh position={[0, 0, back + s.depth / 2]} castShadow receiveShadow>
        <boxGeometry args={[s.screenW + s.bezel * 2, s.screenH + s.bezel * 2, s.depth]} />
        <meshStandardMaterial color={s.bezelColor} metalness={s.bezelMetalness} roughness={s.bezelRoughness} />
      </mesh>
      <mesh ref={screenRef} position={[0, 0, front + 0.001]}>
        <planeGeometry args={[s.screenW, s.screenH]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={s.screenEmissive} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, front + 0.004]} renderOrder={2}>
        <planeGeometry args={[s.screenW, s.screenH]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={s.coverGlassOpacity} roughness={s.coverGlassRoughness} metalness={0} clearcoat={1} depthWrite={false} envMapIntensity={1.6} />
      </mesh>
      <mesh position={[0, -s.screenH / 2 - s.bezel - 0.012, front - 0.006]} userData={{ noMerge: true }}>
        <boxGeometry args={[s.screenW * 0.6, 0.006, 0.006]} />
        <meshStandardMaterial ref={stripRef} color="#000000" emissive={exhibit.accentColor} emissiveIntensity={0.35} toneMapped={false} />
      </mesh>
      <StationPlaque
        exhibit={exhibit}
        position={[s.screenW / 2 + s.bezel + s.plaque.gap + s.plaque.w / 2, s.plaque.y - s.centerY, back]}
      />
    </group>
  );
}
