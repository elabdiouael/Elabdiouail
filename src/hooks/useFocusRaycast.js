'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { aimPoint } from '@/lib/aimPoint';
import { useGameStore } from '@/store/useGameStore';

const exhibitMeshRegistry = new Map();
const picker = { camera: null, ray: new THREE.Raycaster(), ndc: new THREE.Vector2() };

/** Exhibit under a finger or the free cursor, or null. x / y in normalized device coordinates (-1..1). */
export function pickExhibitAt(x, y) {
  if (!picker.camera) return null;
  picker.ray.setFromCamera(picker.ndc.set(x, y), picker.camera);
  picker.ray.far = INTERACTION_CONFIG.focusDistance;
  const [hit] = picker.ray.intersectObjects([...exhibitMeshRegistry.values()].filter((m) => m?.parent), false);
  return hit && hit.distance <= hit.object.userData.focusDistance ? hit.object.userData.exhibitId : null;
}

/** Makes `mesh` focusable under a unique `key` as exhibit `id`, up to `distance` meters away. */
export function registerExhibitMesh(key, mesh, { id = key, distance = INTERACTION_CONFIG.focusDistance } = {}) {
  if (!key || !mesh) return;
  mesh.userData.exhibitId = id;
  mesh.userData.focusDistance = distance;
  exhibitMeshRegistry.set(key, mesh);
}

export function unregisterExhibitMesh(key, mesh) {
  if (!key) return;
  const current = exhibitMeshRegistry.get(key);
  if (!mesh || current === mesh) {
    exhibitMeshRegistry.delete(key);
  }
}

export function useFocusRaycast() {
  const { camera } = useThree();
  const raycasterRef = useRef(null);
  const targetsBufferRef = useRef([]);
  const elapsedMsRef = useRef(0);

  useEffect(() => {
    picker.camera = camera;
    return () => { picker.camera = null; };
  }, [camera]);

  useFrame((_, delta) => {
    const state = useGameStore.getState();
    if (state.phase !== 'explore' || state.isClassicView) {
      return;
    }

    elapsedMsRef.current += delta * 1000;
    if (elapsedMsRef.current < INTERACTION_CONFIG.raycastIntervalMs) {
      return;
    }
    elapsedMsRef.current = 0;

    const targets = targetsBufferRef.current;
    targets.length = 0;
    exhibitMeshRegistry.forEach((mesh) => {
      if (mesh && mesh.parent) {
        targets.push(mesh);
      }
    });

    const aim = aimPoint();
    if (targets.length === 0 || !aim) {
      state.setFocused(null);
      return;
    }

    if (!raycasterRef.current) {
      raycasterRef.current = new THREE.Raycaster();
    }
    const raycaster = raycasterRef.current;
    raycaster.far = INTERACTION_CONFIG.focusDistance;
    raycaster.setFromCamera(aim, camera);

    const hits = raycaster.intersectObjects(targets, false);
    const closest = hits[0];
    const nextId =
      closest && closest.distance <= closest.object.userData.focusDistance
        ? closest.object.userData.exhibitId || null
        : null;

    state.setFocused(nextId);
  });
}
