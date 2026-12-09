'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { buildCoveStrips } from '@/scene/lighting/coveLayout';

/** Every concealed warm LED cove in one instanced draw call (emissive > 1 so bloom catches it). */
export function CoveStrips() {
  const { cove } = LIGHTING_CONFIG;
  const matrices = useMemo(() => buildCoveStrips(), []);
  const ref = useRef(null);
  const res = useMemo(
    () => ({
      geometry: new THREE.BoxGeometry(1, 1, 1),
      material: new THREE.MeshBasicMaterial({ color: new THREE.Color(cove.color).multiplyScalar(cove.intensity) }),
    }),
    [cove]
  );
  useLayoutEffect(() => {
    const mesh = ref.current;
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [matrices]);
  useLayoutEffect(
    () => () => {
      res.geometry.dispose();
      res.material.dispose();
    },
    [res]
  );
  return <instancedMesh ref={ref} args={[res.geometry, res.material, matrices.length]} raycast={() => null} matrixAutoUpdate={false} />;
}
