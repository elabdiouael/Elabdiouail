'use client';

import { useLayoutEffect, useRef } from 'react';
import { mergeStaticGroup } from '@/utils/mergeStaticGroup';

/**
 * Wraps purely static, hand-built decor (plinths, planters, frames, hardware):
 * after its children mount, meshes that look identical are merged into one
 * draw call per material. Children that animate, are raycast, or are named for
 * the bake registry must not be inside (or must carry userData.noMerge).
 * `deps` re-runs the merge when the wrapped content is rebuilt.
 */
export function StaticMerge({ children, deps = [], ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const { restore } = mergeStaticGroup(ref.current);
    return restore;
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group ref={ref} {...props}>
      {children}
    </group>
  );
}
