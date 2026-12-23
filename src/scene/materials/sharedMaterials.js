import * as THREE from 'three';
import { createSurface } from '@/scene/materials/createSurface';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Process-wide shared simple materials (glass, satin steel). Created lazily once
 * and reused by every instance so they compile a single program and are never
 * re-allocated on re-render.
 */
const cache = new Map();

function shared(key, create) {
  if (!cache.has(key)) cache.set(key, create());
  return cache.get(key);
}

export const getGlassMaterial = () =>
  shared('glass', () => createSurface({ ...SCENE_CONFIG.materials.glass }));

export const getFrameMaterial = () =>
  shared('frame', () => {
    const { frame } = SCENE_CONFIG.materials;
    return new THREE.MeshStandardMaterial({ color: SCENE_CONFIG.colors.frame, metalness: frame.metalness, roughness: frame.roughness });
  });

export const getSteelMaterial = () =>
  shared('steel', () => {
    const { steel } = SCENE_CONFIG.materials;
    return new THREE.MeshStandardMaterial({
      color: SCENE_CONFIG.colors.steel,
      metalness: steel.metalness,
      roughness: steel.roughness,
    });
  });
