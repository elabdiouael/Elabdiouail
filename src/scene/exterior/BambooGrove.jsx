'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';
import { windifyMaterial } from '@/scene/atmosphere/windSway';
import { getBambooLeafTexture, getFernTexture } from './courtyardTextures';
import { buildBambooLayout, buildFernLayout } from './foliageLayout';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

function write(mesh, items, toMatrix) {
  items.forEach((it, i) => mesh.setMatrixAt(i, toMatrix(it)));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
}

/**
 * Instanced bamboo culms, alpha leaf cards and ferns, all swaying on the GPU (~2k tris).
 * Bamboo casts into the once-baked sun shadow map so the cedar screen gets dappled shade.
 */
export function BambooGrove() {
  const cfg = ATMOSPHERE.courtyard;
  const groundY = MUSEUM.courtyard.groundY;
  const bamboo = useMemo(() => buildBambooLayout(), []);
  const ferns = useMemo(() => buildFernLayout(), []);
  const culmsRef = useRef(null);
  const cardsRef = useRef(null);
  const fernsRef = useRef(null);

  const res = useMemo(() => {
    const culm = new THREE.CylinderGeometry(cfg.bamboo.radius, cfg.bamboo.radius * 1.2, 1, 6, 6, true).translate(0, 0.5, 0);
    const card = new THREE.PlaneGeometry(1, 1, 1, 2);
    const frond = new THREE.PlaneGeometry(cfg.fern.width, cfg.fern.length, 1, 3).translate(0, cfg.fern.length / 2, 0);
    const leafMat = (map, color) =>
      windifyMaterial(new THREE.MeshStandardMaterial({ map, color, alphaTest: 0.45, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.75, envMapIntensity: 0.5 }), groundY);
    return {
      culm, card, frond,
      culmMat: windifyMaterial(new THREE.MeshStandardMaterial({ color: cfg.bamboo.culmColor, roughness: 0.55, envMapIntensity: 0.6 }), groundY),
      cardMat: leafMat(getBambooLeafTexture(), cfg.bamboo.leafColor),
      fernMat: leafMat(getFernTexture(), cfg.fern.color),
    };
  }, [cfg, groundY]);

  useEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);

  useLayoutEffect(() => {
    write(culmsRef.current, bamboo.culms, (c) => {
      _q.setFromEuler(_e.set(c.tilt[1], 0, -c.tilt[0]));
      return _m.compose(_p.set(...c.pos), _q, _s.set(1, c.height, 1));
    });
    write(cardsRef.current, bamboo.cards, (c) => {
      _q.setFromEuler(_e.set(0.25, c.yaw, 0, 'YXZ'));
      return _m.compose(_p.set(...c.pos), _q, _s.set(c.size, c.size, 1));
    });
    write(fernsRef.current, ferns, (f) => {
      _q.setFromEuler(_e.set(f.pitch, f.yaw, 0, 'YXZ'));
      return _m.compose(_p.set(...f.pos), _q, _s.set(f.scale, f.scale, f.scale));
    });
  }, [bamboo, ferns]);

  return (
    <group>
      <instancedMesh ref={culmsRef} args={[res.culm, res.culmMat, bamboo.culms.length]} castShadow receiveShadow />
      <instancedMesh ref={cardsRef} args={[res.card, res.cardMat, bamboo.cards.length]} castShadow receiveShadow />
      <instancedMesh ref={fernsRef} args={[res.frond, res.fernMat, ferns.length]} receiveShadow />
    </group>
  );
}
