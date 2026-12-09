'use client';

import { useLayoutEffect, useRef } from 'react';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { applyWindSway } from '@/scene/atmosphere/windSway';

/** A grounded scanned plant whose leaves sway in the courtyard breeze (GPU-only). */
export function SwayingModel({ baseY = 0, ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => (ref.current ? applyWindSway(ref.current, baseY) : undefined), [baseY]);
  return (
    <group ref={ref}>
      <ArchvizModel {...props} />
    </group>
  );
}
