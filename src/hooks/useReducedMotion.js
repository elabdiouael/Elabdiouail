'use client';

import { useEffect, useRef } from 'react';

/** Ref tracking `prefers-reduced-motion: reduce` (readable inside useFrame). */
export function useReducedMotionRef() {
  const ref = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    ref.current = mq.matches;
    const onChange = (e) => {
      ref.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return ref;
}
