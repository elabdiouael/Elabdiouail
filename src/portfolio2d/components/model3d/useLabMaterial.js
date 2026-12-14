'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

const { finishes } = PORTFOLIO2D_CONFIG.lab;

/**
 * One physical material driven by the lab controls (rebuilt when they change). `color` null falls back
 * to `base`; finish = glaze | matte | metal. Disposed with the component.
 */
export function useLabMaterial({ color, base, finish, wireframe, emissive }) {
  const material = useMemo(() => {
    const f = finishes[finish] ?? finishes.glaze;
    return new THREE.MeshPhysicalMaterial({
      color: color ?? base,
      roughness: f.roughness,
      metalness: f.metalness,
      clearcoat: f.clearcoat,
      clearcoatRoughness: 0.08,
      wireframe,
      emissive: emissive ?? '#000000',
      emissiveIntensity: emissive ? 1.6 : 0,
    });
  }, [color, base, finish, wireframe, emissive]);
  useEffect(() => () => material.dispose(), [material]);
  return material;
}

/** Exponential damping toward a target (frame-rate independent). */
export const damp = (current, target, lambda, delta) => current + (target - current) * (1 - Math.exp(-lambda * Math.min(delta, 0.05)));
