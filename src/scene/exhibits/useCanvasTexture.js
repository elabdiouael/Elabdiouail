'use client';

import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Builds a static high-DPI CanvasTexture once from `draw(ctx, width, height)`
 * (sRGB, anisotropic, mipmapped) and disposes it on unmount.
 * `draw` must be referentially stable (module-level function or memoized).
 */
export function useCanvasTexture(draw, width, height, data) {
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());
  const texture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext('2d'), width, height, data);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, maxAnisotropy);
    return tex;
  }, [draw, width, height, data, maxAnisotropy]);

  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}
