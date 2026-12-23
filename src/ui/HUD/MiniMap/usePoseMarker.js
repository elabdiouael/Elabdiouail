'use client';

import { useEffect, useRef } from 'react';
import { visitorPose } from '@/lib/visitorPose';

/**
 * Moves an SVG <g> to a live pose (the visitor's by default) every animation frame (no React
 * re-renders). Returns the ref to attach to the marker group.
 */
export function usePoseMarker(active = true, pose = visitorPose) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return undefined;
    let raf = 0;
    const tick = () => {
      const g = ref.current;
      if (g && pose.ready) {
        const deg = (-pose.yaw * 180) / Math.PI;
        g.setAttribute('transform', `translate(${pose.x.toFixed(3)} ${pose.z.toFixed(3)}) rotate(${deg.toFixed(1)})`);
        g.style.opacity = '1';
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, pose]);
  return ref;
}
