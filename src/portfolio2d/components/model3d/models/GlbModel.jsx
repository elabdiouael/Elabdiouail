'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { damp } from '@/portfolio2d/components/model3d/useLabMaterial';

const { finishes, explodeDamp } = PORTFOLIO2D_CONFIG.lab;

/** Scales a clone to `height`, stands it on y = 0 and remembers each mesh's rest position. */
function prepare(scene, height) {
  const root = scene.clone(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const s = height / Math.max(size.y, 1e-3);
  root.scale.setScalar(s);
  const c = box.getCenter(new THREE.Vector3());
  root.position.set(-c.x * s, -box.min.y * s, -c.z * s);
  const meshes = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    o.material = o.material.clone();
    o.userData.original = { color: o.material.color.clone(), roughness: o.material.roughness, metalness: o.material.metalness };
    const centre = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
    o.userData.rest = o.position.clone();
    o.userData.dir = centre.sub(c).normalize();
    meshes.push(o);
  });
  return { root, meshes };
}

/** A scanned Poly Haven model with the lab's color / finish / wireframe / explode controls. */
export function GlbModel({ path, height, color, finish, wireframe, explode }) {
  const { scene } = useGLTF(path, ASSETS_CONFIG.dracoDecoderPath);
  const model = useMemo(() => prepare(scene, height), [scene, height]);
  const amount = useRef(0);

  useEffect(() => () => model.meshes.forEach((m) => m.material.dispose()), [model]);

  useEffect(() => {
    const f = finishes[finish] ?? finishes.glaze;
    model.meshes.forEach((m) => {
      const o = m.userData.original;
      m.material.color.copy(color ? new THREE.Color(color) : o.color);
      m.material.roughness = color ? f.roughness : o.roughness;
      m.material.metalness = color ? f.metalness : o.metalness;
      m.material.wireframe = wireframe;
      m.material.needsUpdate = true;
    });
  }, [model, color, finish, wireframe]);

  useFrame((_, delta) => {
    amount.current = damp(amount.current, explode, explodeDamp, delta);
    const k = amount.current * 0.6 / model.root.scale.x;
    model.meshes.forEach((m) => m.position.copy(m.userData.rest).addScaledVector(m.userData.dir, k));
  });

  return <primitive object={model.root} />;
}
