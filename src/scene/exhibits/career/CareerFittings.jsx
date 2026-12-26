'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { CAREER_WALL } from '@/config/career.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { getFrameMaterial } from '@/scene/materials/sharedMaterials';
import { buildCareerFittings } from './buildCareerFittings';
import { atlasHeight, drawCareerAtlas } from './careerAtlas';

const { atlas, glass, led, rail, year } = CAREER_WALL;
const PRINTS = { steps: TIMELINE_EXHIBITS, colors: SCENE_CONFIG.colors };
const HEIGHT = atlasHeight(TIMELINE_EXHIBITS.length);
const LED = new THREE.Color(led.color).multiplyScalar(led.intensity);

/** Reading rails, years, glass and LED lines of the career wall: five draw calls for every niche together. */
export function CareerFittings() {
  const parts = useMemo(() => buildCareerFittings(), []);
  useEffect(() => () => Object.values(parts).forEach((g) => g.dispose()), [parts]);
  const picture = useCanvasTexture(drawCareerAtlas, atlas.width, HEIGHT, PRINTS);

  return (
    <group>
      <mesh geometry={parts.rails} material={getFrameMaterial()} castShadow />
      <mesh geometry={parts.prints}>
        <meshStandardMaterial map={picture} emissive="#ffffff" emissiveMap={picture} emissiveIntensity={rail.backlight} roughness={0.6} />
      </mesh>
      <mesh geometry={parts.years} renderOrder={1}>
        <meshBasicMaterial map={picture} transparent opacity={year.opacity} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
      <mesh geometry={parts.leds}>
        <meshBasicMaterial color={LED} toneMapped={false} />
      </mesh>
      <mesh geometry={parts.glass} renderOrder={2}>
        <meshStandardMaterial color={glass.color} transparent opacity={glass.opacity} roughness={glass.roughness} envMapIntensity={glass.envMapIntensity} depthWrite={false} />
      </mesh>
    </group>
  );
}
