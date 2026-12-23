'use client';

import { useEffect, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Scanned PBR set (albedo + OpenGL normal + ARM packed AO/Roughness/Metal)
 * for a slot in ASSETS_CONFIG.textures. Source images are loaded once and
 * cached by drei; each caller gets lightweight clones (shared GPU source)
 * with its own repeat, anisotropy and correct color spaces.
 */
export function usePBRTextureSet(slot, repeatX = 1, repeatY = 1) {
  const def = ASSETS_CONFIG.textures[slot];
  const [albedo, normal, arm] = useTexture([def.map, def.normalMap, def.arm]);
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());

  const set = useMemo(() => {
    const { color, detail } = SCENE_CONFIG.anisotropy;
    const prepare = (source, isColor) => {
      const tex = source.clone();
      tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = Math.min(isColor ? color : detail, maxAnisotropy);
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

  useEffect(
    () => () => {
      set.map.dispose();
      set.normalMap.dispose();
      set.roughnessMap.dispose();
    },
    [set]
  );

  return set;
}

export function preloadPBRTextures() {
  Object.values(ASSETS_CONFIG.textures).forEach((def) =>
    useTexture.preload([def.map, def.normalMap, def.arm])
  );
}
