'use client';

import { useEffect, useMemo } from 'react';
import { useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { bootPreset } from '@/lib/bootPreset';
import { trackUpgrade } from '@/scene/assets/textureUpgrade';

const urls = (def) => [def.map, def.normalMap, def.arm];

/**
 * Scanned PBR set (albedo + OpenGL normal + ARM packed AO/Roughness/Metal)
 * for a slot in ASSETS_CONFIG.textures. Source images are loaded once and never
 * uploaded themselves; each caller gets lightweight clones (shared GPU source)
 * with its own repeat, anisotropy and correct color spaces.
 */
export function usePBRTextureSet(slot, repeatX = 1, repeatY = 1) {
  const def = ASSETS_CONFIG.textures[slot];
  const [albedo, normal, arm] = useLoader(THREE.TextureLoader, urls(def));
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());

  const set = useMemo(() => {
    const { color, detail } = SCENE_CONFIG.anisotropy;
    const limit = Math.min(maxAnisotropy, bootPreset().anisotropy);
    const prepare = (source, isColor) => {
      const tex = source.clone();
      tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = Math.min(isColor ? color : detail, limit);
      tex.needsUpdate = true;
      return tex;
    };
    const armTex = prepare(arm, false);
    return {
      map: prepare(albedo, true),
      normalMap: prepare(normal, false),
      roughnessMap: armTex,
      aoMap: armTex,
    };
  }, [albedo, normal, arm, repeatX, repeatY, maxAnisotropy]);

  useEffect(() => {
    const maps = [[set.map, def.full.map], [set.normalMap, def.full.normalMap], [set.roughnessMap, def.full.arm]];
    const untrack = maps.map(([tex, url]) => trackUpgrade(url, tex));
    return () => {
      untrack.forEach((fn) => fn());
      maps.forEach(([tex]) => tex.dispose());
    };
  }, [set, def]);

  return set;
}

export function preloadPBRTextures() {
  Object.values(ASSETS_CONFIG.textures).forEach((def) => useLoader.preload(THREE.TextureLoader, urls(def)));
}
