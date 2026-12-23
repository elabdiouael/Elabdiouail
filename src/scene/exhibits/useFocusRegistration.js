'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { registerExhibitMesh, unregisterExhibitMesh } from '@/hooks/useFocusRaycast';

/**
 * Ref for the mesh the center-screen raycast should treat as exhibit `id`. `key` tells
 * apart several meshes showing the same exhibit; `distance` overrides the focus reach.
 */
export function useFocusRegistration(id, key = id, distance = undefined) {
  const ref = useRef(null);
  // Raycast targets must stay individual meshes (StaticMerge runs in a parent layout effect).
  useLayoutEffect(() => {
    if (ref.current) ref.current.userData.noMerge = true;
  }, []);
  useEffect(() => {
    const mesh = ref.current;
    registerExhibitMesh(key, mesh, { id, distance });
    return () => unregisterExhibitMesh(key, mesh);
  }, [id, key, distance]);
  return ref;
}
