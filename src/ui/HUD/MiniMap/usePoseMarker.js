'use client';

import { useEffect, useRef } from 'react';
import { visitorPose } from '@/lib/visitorPose';

/**
 * Moves an SVG <g> to the visitor's pose every animation frame (no React
 * re-renders). Returns the ref to attach to the marker group.
 */
export function usePoseMarker(active = true) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return undefined;
    let raf = 0;
    const tick = () => {
      const g = ref.current;
      if (g && visitorPose.ready) {
        const deg = (-visitorPose.yaw * 180) / Math.PI;
        g.setAttribute('transform', `translate(${visitorPose.x.toFixed(3)} ${visitorPose.z.toFixed(3)}) rotate(${deg.toFixed(1)})`);
        g.style.opacity = '1';
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return ref;
}
