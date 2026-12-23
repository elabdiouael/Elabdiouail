'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { recoverScene } from '@/lib/recovery';

/** A GPU that runs out of memory drops the canvas: restart lighter instead of staying black. */
export function ContextGuard() {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    const onLost = (event) => {
      event.preventDefault();
      recoverScene('lost');
    };
    canvas.addEventListener('webglcontextlost', onLost);
    return () => canvas.removeEventListener('webglcontextlost', onLost);
  }, [gl]);
  return null;
}
