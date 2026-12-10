'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { MOOD_CONFIG } from '@/config/mood.config';
import { moodState } from '@/lib/moodState';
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
  // Evening moods turn the coves up.
  const applied = useRef(-1);
  useFrame(() => {
    if (applied.current === moodState.version) return;
    applied.current = moodState.version;
    res.material.color.set(cove.color).multiplyScalar(cove.intensity * (1 + moodState.glow * MOOD_CONFIG.glowBoost.cove));
  });
  useLayoutEffect(
    () => () => {
      res.geometry.dispose();
      res.material.dispose();
    },
    [res]
  );
  return <instancedMesh ref={ref} args={[res.geometry, res.material, matrices.length]} raycast={() => null} matrixAutoUpdate={false} />;
}
