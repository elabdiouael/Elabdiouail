'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildBakeShell } from '@/baking/buildBakeShell';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Depth pre-pass of the static shell: one position-only draw call before everything
 * else. Walls then hide whatever stands behind them before it is shaded, and the shell
 * itself, drawn last, shades each visible pixel exactly once.
 */
export function ShellDepth() {
  const { renderOrder } = SCENE_CONFIG;
  const res = useMemo(() => {
    const parts = buildBakeShell().map(({ geometry }) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', geometry.attributes.position);
      g.setIndex(geometry.index);
      return g;
    });
    return {
      geometry: mergeGeometries(parts),
      // Pushed back a hair so the real surfaces always pass the depth test.
      material: new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }),
    };
  }, []);
  useEffect(() => () => {
    res.geometry.dispose();
    res.material.dispose();
  }, [res]);
  return <mesh args={[res.geometry, res.material]} renderOrder={renderOrder.depth} raycast={() => null} matrixAutoUpdate={false} />;
}
