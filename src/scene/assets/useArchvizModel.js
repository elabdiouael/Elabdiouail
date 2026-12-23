'use client';

import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ASSETS_CONFIG, fullModelPath } from '@/config/assets.config';
import { bootPreset } from '@/lib/bootPreset';
import { trackModelUpgrade } from '@/scene/assets/textureUpgrade';
import { batchByMaterial } from '@/utils/batchByMaterial';
import { disposeObject3D } from '@/utils/disposeObject3D';
import { normalizeAndGroundModel } from '@/utils/normalizeAndGroundModel';
import { upgradeToPhysical } from '@/utils/upgradeToPhysical';

const refCounts = new Map();
/** gltf.scene → Map(slot → batched template) so every placement shares merged geometry. */
const batchCache = new WeakMap();

function batchedTemplate(gltf, slot, def) {
  let bySlot = batchCache.get(gltf.scene);
  if (!bySlot) {
    bySlot = new Map();
    batchCache.set(gltf.scene, bySlot);
  }
  if (!bySlot.has(slot)) {
    const picked = new THREE.Group();
    picked.name = `archviz-${slot}`;
    gltf.scene.children.forEach((child) => {
      if (!def.nodes || def.nodes.includes(child.name)) picked.add(child.clone(true));
    });
    const batch = batchByMaterial(picked);
    batch.materials = [];
    if (def.physical && bootPreset().physical) {
      batch.root.traverse((m) => {
        if (!m.isMesh) return;
        m.material = upgradeToPhysical(m.material, def.physical);
        batch.materials.push(m.material);
      });
    }
    bySlot.set(slot, batch);
  }
  return bySlot.get(slot);
}

function disposeBatches(scene) {
  batchCache.get(scene)?.forEach(({ geometries, materials }) => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  });
  batchCache.delete(scene);
}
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
    disposeBatches(scene);
    disposeObject3D(scene);
    useGLTF.clear(path);
  }, DISPOSE_GRACE_MS);
}

/**
 * Loads a Draco/WebP-optimized Poly Haven model by slot, keeps only the listed
 * variant nodes, merges meshes per material (static batching) and returns a
 * normalized, grounded clone ready for <primitive>.
 */
export function useArchvizModel(slot, { height, surfaceY = 0, envMapIntensity } = {}) {
  const def = ASSETS_CONFIG.models[slot];
  const gltf = useGLTF(def.path, ASSETS_CONFIG.dracoDecoderPath);
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());

  const object = useMemo(() => {
    // Clone the batched template (shares merged geometry + materials, own transforms).
    const root = batchedTemplate(gltf, slot, def).root.clone(true);
    return normalizeAndGroundModel(root, height, surfaceY, {
      envMapIntensity: envMapIntensity ?? ASSETS_CONFIG.modelEnvMapIntensity,
      anisotropy: Math.min(8, bootPreset().anisotropy, maxAnisotropy),
    });
  }, [gltf, def, slot, height, surfaceY, envMapIntensity, maxAnisotropy]);

  useEffect(() => {
    retain(def.path);
    if (refCounts.get(def.path) === 1) trackModelUpgrade(fullModelPath(def.path), gltf);
    return () => release(def.path, gltf.scene);
  }, [def.path, gltf]);

  return object;
}

/** Kick off all model downloads early so the loading screen reports them. */
export function preloadArchvizModels() {
  const paths = new Set(Object.values(ASSETS_CONFIG.models).map((m) => m.path));
  paths.forEach((path) => useGLTF.preload(path, ASSETS_CONFIG.dracoDecoderPath));
}
