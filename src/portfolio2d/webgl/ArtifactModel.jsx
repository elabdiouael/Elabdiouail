'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '../hooks/useMotionPrefs';

const A = PORTFOLIO2D_CONFIG.webgl.artifact;

/** Scale `object` to `height`, centre it on X/Z and stand it on y = 0. */
function grounded(object, height) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const s = height / (size.y || 1);
  object.scale.setScalar(s);
  box.setFromObject(object);
  const c = box.getCenter(new THREE.Vector3());
  object.position.set(-c.x, -box.min.y, -c.z);
  return object;
}

/** The museum's own marble bust (Draco GLB), turning with page scroll. */
export function ArtifactModel({ host }) {
  const spin = useRef(null);
  const { scene } = useGLTF(ASSETS_CONFIG.models[A.slot].path, ASSETS_CONFIG.dracoDecoderPath);
  const model = useMemo(() => grounded(scene.clone(true), A.height), [scene]);

  useFrame((state, delta) => {
    const g = spin.current;
    if (!g || !host.current) return;
    const r = host.current.getBoundingClientRect();
    const progress = 1 - (r.top + r.height) / (window.innerHeight + r.height);
    const target = (progress - 0.5) * A.spinPerScroll + (motionAllowed() ? state.clock.elapsedTime * A.idleSpin : 0);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target, 4, delta);
  });

  return (
    <group ref={spin}>
      <primitive object={model} />
    </group>
  );
}
