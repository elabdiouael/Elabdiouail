'use client';

import { useLayoutEffect, useRef } from 'react';
import { addSolid, removeSolid } from './collisionWorld';

/** Invisible box the visitor cannot walk through, placed like any mesh. `half` = half extents. */
export function Solid({ half, ...placement }) {
  const ref = useRef(null);
  const [x, y, z] = half;
  useLayoutEffect(() => {
    ref.current.updateWorldMatrix(true, false);
    const solid = addSolid([x, y, z], ref.current.matrixWorld);
    return () => removeSolid(solid);
  }, [x, y, z]);
  return <group ref={ref} {...placement} />;
}
