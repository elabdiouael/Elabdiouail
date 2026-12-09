'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { usePBRTextureSet } from '@/scene/materials/usePBRTextureSet';

/**
 * Drop-in material backed by a real scanned Poly Haven PBR set.
 * <mesh><PBRMaterial slot="floorOak" color="#c49a6c" /></mesh>
 * - Slots with `albedoMean` are albedo-normalized: `color` is the true mean albedo.
 * - `useAlbedo={false}` keeps only normal + ARM detail (e.g. dyed fabric scans).
 * - `physical` switches to MeshPhysicalMaterial (sheen / clearcoat props pass through).
 */
export function PBRMaterial({
  slot,
  repeat = [1, 1],
  physical = false,
  useAlbedo = true,
  normalScale = 1,
  aoMapIntensity = 0.85,
  roughness = 1,
  metalness = 0,
  materialRef,
  ...rest
}) {
  const tex = usePBRTextureSet(slot, repeat[0], repeat[1]);
  const mean = useAlbedo ? ASSETS_CONFIG.textures[slot].albedoMean : null;
  const meanInv = useMemo(
    () => (mean ? new THREE.Vector3(1 / mean[0], 1 / mean[1], 1 / mean[2]) : null),
    [mean]
  );

  const onBeforeCompile = useCallback(
    (shader) => {
      if (!meanInv) return;
      shader.uniforms.uAlbedoMeanInv = { value: meanInv };
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 uAlbedoMeanInv;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb *= uAlbedoMeanInv;');
    },
    [meanInv]
  );

  const shared = {
    ref: materialRef,
    map: useAlbedo ? tex.map : null,
    normalMap: tex.normalMap,
    normalScale: [normalScale, normalScale],
    roughnessMap: tex.roughnessMap,
    aoMap: tex.aoMap,
    aoMapIntensity,
    roughness,
    metalness,
    onBeforeCompile,
    customProgramCacheKey: meanInv ? () => 'pbr-albedo-normalized' : undefined,
    ...rest,
  };
  return physical ? <meshPhysicalMaterial {...shared} /> : <meshStandardMaterial {...shared} />;
}
