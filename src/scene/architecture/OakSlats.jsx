'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { buildSlatMatrices } from '@/scene/architecture/slatLayout';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** Every oak acoustic slat in the museum as ONE instanced draw call. */
export function OakSlats() {
  const { materials: m, colors } = SCENE_CONFIG;
  const matrices = useMemo(() => buildSlatMatrices(), []);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const ref = useRef(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((mat, i) => mesh.setMatrixAt(i, mat));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return () => geometry.dispose();
  }, [matrices, geometry]);

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, matrices.length]} castShadow receiveShadow>
      <PBRMaterial slot="oak" repeat={[0.12, 2.4]} color={colors.oak} roughness={m.oak.roughness} normalScale={m.oak.normalScale} />
    </instancedMesh>
  );
}
