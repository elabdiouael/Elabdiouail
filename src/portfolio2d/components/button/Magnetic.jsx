'use client';

import { useRef } from 'react';
import { useMagnetic } from '@/portfolio2d/hooks/usePointerFx';
import motion from '@/portfolio2d/components/animation/motion.module.css';

/** Wraps a CTA so it drifts toward the cursor and springs back on leave. */
export function Magnetic({ children, className = '' }) {
  const ref = useRef(null);
  useMagnetic(ref);
  return (
    <span ref={ref} className={`${motion.magnetic} ${className}`} style={{ display: 'inline-flex' }}>
      {children}
    </span>
  );
}
