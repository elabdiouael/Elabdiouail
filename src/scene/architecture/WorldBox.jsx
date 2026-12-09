'use client';

import { forwardRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { boxProjectUVs } from '@/utils/boxProjectUVs';

/**
 * Box mesh with world-scaled box-projected UVs (constant texel density).
 * Children are the material. `tile` = meters per texture repeat.
 */
export const WorldBox = forwardRef(function WorldBox(
  { args, tile = 1, uvOffset = [0, 0], children, ...meshProps },
  ref
) {
  const [w, h, d] = args;
  const geometry = useMemo(
    () => boxProjectUVs(new THREE.BoxGeometry(w, h, d), tile, uvOffset),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [w, h, d, tile, uvOffset[0], uvOffset[1]]
  );
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh ref={ref} geometry={geometry} {...meshProps}>
      {children}
    </mesh>
  );
});
