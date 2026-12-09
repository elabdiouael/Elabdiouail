'use client';

import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { disposeObject3D } from '@/utils/disposeObject3D';
import { normalizeAndGroundModel } from '@/utils/normalizeAndGroundModel';

const refCounts = new Map();
const DISPOSE_GRACE_MS = 1500;

function retain(path) {
  refCounts.set(path, (refCounts.get(path) || 0) + 1);
}

/** Deferred release so StrictMode double-mounts / quick remounts never hit a freed asset. */
function release(path, scene) {
  refCounts.set(path, (refCounts.get(path) || 1) - 1);
  setTimeout(() => {
    if ((refCounts.get(path) || 0) > 0) return;
    refCounts.delete(path);
    disposeObject3D(scene);
    useGLTF.clear(path);
  }, DISPOSE_GRACE_MS);
}

/**
 * Loads a Draco/WebP-optimized Poly Haven model by slot, keeps only the listed
 * variant nodes, and returns a normalized, grounded clone ready for <primitive>.
 */
export function useArchvizModel(slot, { height, surfaceY = 0, envMapIntensity } = {}) {
  const def = ASSETS_CONFIG.models[slot];
  const gltf = useGLTF(def.path, ASSETS_CONFIG.dracoDecoderPath);
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());

  const object = useMemo(() => {
    const root = new THREE.Group();
    root.name = `archviz-${slot}`;
    gltf.scene.children.forEach((child) => {
      if (!def.nodes || def.nodes.includes(child.name)) root.add(child.clone(true));
    });
    return normalizeAndGroundModel(root, height, surfaceY, {
      envMapIntensity: envMapIntensity ?? ASSETS_CONFIG.modelEnvMapIntensity,
      anisotropy: Math.min(8, maxAnisotropy),
    });
  }, [gltf, def, slot, height, surfaceY, envMapIntensity, maxAnisotropy]);

  useEffect(() => {
    retain(def.path);
    return () => release(def.path, gltf.scene);
  }, [def.path, gltf]);

  return object;
}

/** Kick off all model downloads early so the loading screen reports them. */
export function preloadArchvizModels() {
  const paths = new Set(Object.values(ASSETS_CONFIG.models).map((m) => m.path));
  paths.forEach((path) => useGLTF.preload(path, ASSETS_CONFIG.dracoDecoderPath));
}
