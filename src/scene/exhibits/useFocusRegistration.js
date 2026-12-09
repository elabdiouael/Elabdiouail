'use client';

import { useEffect, useRef } from 'react';
import { registerExhibitMesh, unregisterExhibitMesh } from '@/hooks/useFocusRaycast';

/** Ref for the mesh the center-screen raycast should treat as exhibit `id`. */
export function useFocusRegistration(id) {
  const ref = useRef(null);
  useEffect(() => {
    const mesh = ref.current;
    registerExhibitMesh(id, mesh);
    return () => unregisterExhibitMesh(id, mesh);
  }, [id]);
  return ref;
}
