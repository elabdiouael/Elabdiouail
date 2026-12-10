'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { buildFeltMatrices, buildSlatMatrices } from '@/scene/architecture/slatLayout';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** Deterministic per-slat tone (sawn boards never match): 0..1 hash of the index. */
const tone = (i) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Every oak acoustic slat in the museum as ONE instanced draw call (each board
 * with its own tone), plus the dark felt backing behind the slatted walls.
 */
export function OakSlats() {
  const { materials: m, colors } = SCENE_CONFIG;
  const matrices = useMemo(() => buildSlatMatrices(), []);
  const felt = useMemo(() => buildFeltMatrices(), []);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const ref = useRef(null);
  const feltRef = useRef(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const [lo, hi] = m.oak.toneRange;
    const c = new THREE.Color();
    matrices.forEach((mat, i) => {
      mesh.setMatrixAt(i, mat);
      mesh.setColorAt(i, c.setScalar(lo + (hi - lo) * tone(i)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    const backing = feltRef.current;
    felt.forEach((mat, i) => backing.setMatrixAt(i, mat));
    backing.instanceMatrix.needsUpdate = true;
    backing.computeBoundingSphere();
    return () => geometry.dispose();
  }, [matrices, felt, geometry, m.oak.toneRange]);

  return (
    <group>
      <instancedMesh ref={ref} args={[geometry, undefined, matrices.length]} castShadow receiveShadow>
        <PBRMaterial slot="oak" repeat={[0.12, 2.4]} color={colors.oak} roughness={m.oak.roughness} normalScale={m.oak.normalScale} />
      </instancedMesh>
      <instancedMesh ref={feltRef} args={[geometry, undefined, felt.length]} receiveShadow>
        <meshStandardMaterial color={m.felt.color} roughness={m.felt.roughness} />
      </instancedMesh>
    </group>
  );
}
