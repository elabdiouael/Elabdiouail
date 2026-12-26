'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { createObjectMaterial } from '@/scene/materials/objectMaterial';
import { damp } from '@/portfolio2d/components/model3d/useLabMaterial';

const { finishes, explodeDamp } = PORTFOLIO2D_CONFIG.lab;

/**
 * Scales a clone to `height`, stands it on y = 0 and remembers each mesh's rest position.
 * `node` takes one object out of the file: one of the career objects, painted on its vertices.
 */
function prepare(scene, height, node) {
  const root = new THREE.Group();
  root.add((node ? scene.getObjectByName(node) : scene).clone(true));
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
    o.userData.original = node ? createObjectMaterial() : o.material.clone();
    o.userData.plain = new THREE.MeshStandardMaterial();
    o.material = o.userData.original;
    const centre = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
    o.userData.rest = o.position.clone();
    o.userData.dir = centre.sub(c).normalize();
    meshes.push(o);
  });
  return { root, meshes };
}

/** A model file with the lab's color / finish / wireframe / explode controls. */
export function GlbModel({ path, height, node, color, finish, wireframe, explode }) {
  const { scene } = useGLTF(path, ASSETS_CONFIG.dracoDecoderPath);
  const model = useMemo(() => prepare(scene, height, node), [scene, height, node]);
  const amount = useRef(0);

  useEffect(() => () => model.meshes.forEach(({ userData: { original, plain } }) => [original, plain].forEach((m) => m.dispose())), [model]);

  useEffect(() => {
    const f = finishes[finish] ?? finishes.glaze;
    model.meshes.forEach((m) => {
      const { original, plain } = m.userData;
      if (color) plain.setValues({ color, roughness: f.roughness, metalness: f.metalness, map: original.map, normalMap: original.normalMap });
      m.material = color ? plain : original;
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
