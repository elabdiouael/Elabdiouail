'use client';

import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { CAREER_WALL } from '@/config/career.config';
import { CAREER_FACE, CAREER_NICHES, CAREER_TURN } from '@/data/careerNiches';
import { attachNicheLight } from '@/scene/materials/nicheLightChunk';
import { createObjectMaterial, paintObject } from '@/scene/materials/objectMaterial';

const { niche, objectLine, plain } = CAREER_WALL;
const PATH = ASSETS_CONFIG.models.careerObjects.path;
const KEPT = ['position', 'normal', 'uv', 'color'];

/** The modelled object of a career step in its own space, or a plain block when it has none. */
function objectOf(scene, id) {
  const mesh = scene.getObjectByName(id);
  if (!mesh?.isMesh) return paintObject(new THREE.BoxGeometry(...plain.size).translate(0, plain.size[1] / 2, 0), plain);
  const geometry = mesh.geometry.clone();
  Object.keys(geometry.attributes).forEach((name) => KEPT.includes(name) || geometry.deleteAttribute(name));
  return geometry.applyMatrix4(mesh.matrixWorld);
}

/** All objects of the career, each standing in its niche: one mesh, one material, no texture. */
export function CareerObjects() {
  const { scene } = useGLTF(PATH, ASSETS_CONFIG.dracoDecoderPath);
  const res = useMemo(() => {
    scene.updateMatrixWorld(true);
    const x = CAREER_FACE - niche.depth + objectLine;
    const parts = CAREER_NICHES.map(({ id, z }) => objectOf(scene, id).rotateY(CAREER_TURN).translate(x, niche.y[0], z));
    const geometry = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    const material = createObjectMaterial();
    attachNicheLight(material);
    return { geometry, material };
  }, [scene]);
  useEffect(() => () => {
    res.geometry.dispose();
    res.material.dispose();
  }, [res]);

  return <mesh args={[res.geometry, res.material]} receiveShadow raycast={() => null} userData={{ noMerge: true }} matrixAutoUpdate={false} />;
}
