'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { registerExhibitMesh, unregisterExhibitMesh } from '@/hooks/useFocusRaycast';

/** Ref for the mesh the center-screen raycast should treat as exhibit `id`. */
export function useFocusRegistration(id) {
  const ref = useRef(null);
  // Raycast targets must stay individual meshes (StaticMerge runs in a parent layout effect).
  useLayoutEffect(() => {
    if (ref.current) ref.current.userData.noMerge = true;
  }, []);
  useEffect(() => {
    const mesh = ref.current;
    registerExhibitMesh(id, mesh);
    return () => unregisterExhibitMesh(id, mesh);
  }, [id]);
  return ref;
}
