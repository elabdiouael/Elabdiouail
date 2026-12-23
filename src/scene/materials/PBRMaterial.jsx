'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { injectArchitecturalGI } from '@/scene/materials/architecturalGI';
import { bootPreset } from '@/lib/bootPreset';
import { standardProps } from '@/scene/materials/createSurface';
import { injectStoneJoints } from '@/scene/materials/stoneJointsChunk';
import { usePBRTextureSet } from '@/scene/materials/usePBRTextureSet';

/**
 * Drop-in material backed by a real scanned Poly Haven PBR set.
 * <mesh><PBRMaterial slot="concrete" tile={3.2} color="#b9b2a6" /></mesh>
 * - `tile` = meters per texture repeat for meshes with UVs in meters (shell builders);
 *   `repeat` sets an explicit repeat for meshes with 0..1 UVs.
 * - Slots with `albedoMean` are albedo-normalized: `color` is the true mean albedo.
 * - `joints` = { size:[x,z], width, darken, variation } adds world-space stone joints.
 * - `gi` adds the procedural Architectural GI (crevice / corner occlusion) for the shell.
 * - `physical` switches to MeshPhysicalMaterial (sheen / clearcoat props pass through),
 *   except on presets without physical layers.
 */
export function PBRMaterial({
  slot,
  tile,
  repeat,
  physical = false,
  useAlbedo = true,
  normalScale = 1,
  aoMapIntensity = 0.85,
  roughness = 1,
  metalness = 0,
  joints = null,
  gi = false,
  materialRef,
  ...rest
}) {
  const [rx, ry] = repeat || (tile ? [1 / tile, 1 / tile] : [1, 1]);
  const tex = usePBRTextureSet(slot, rx, ry);
  const mean = useAlbedo ? ASSETS_CONFIG.textures[slot].albedoMean : null;
  const meanInv = useMemo(
    () => (mean ? new THREE.Vector3(1 / mean[0], 1 / mean[1], 1 / mean[2]) : null),
    [mean]
  );

  const onBeforeCompile = useCallback(
    (shader) => {
      if (meanInv) {
        shader.uniforms.uAlbedoMeanInv = { value: meanInv };
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform vec3 uAlbedoMeanInv;')
          .replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb *= uAlbedoMeanInv;');
      }
      if (joints) injectStoneJoints(shader, joints);
      if (gi) injectArchitecturalGI(shader);
    },
    [meanInv, joints, gi]
  );

  // Stable identity: the baked-light patch wraps this function on the live material.
  const customProgramCacheKey = useMemo(() => {
    const key = `pbr-${meanInv ? 'n' : 'r'}-${joints ? 'j' : 'p'}-${gi ? 'g' : 'x'}`;
    return () => key;
  }, [meanInv, joints, gi]);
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
    customProgramCacheKey,
    ...rest,
  };
  if (physical && bootPreset().physical) return <meshPhysicalMaterial {...shared} />;
  return <meshStandardMaterial {...standardProps(shared)} />;
}
