'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { buildTrackLayout } from '@/scene/lighting/trackLayout';

const UP = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

/** Instance matrices for rails, stems (rail → head), aimed head bodies and lenses. */
function buildMatrices({ heads, rails }, cfg) {
  const out = { rails: [], stems: [], bodies: [], lenses: [] };
  const id = new THREE.Quaternion();
  rails.forEach((r) => {
    const len = r.to - r.from;
    const mid = (r.from + r.to) / 2;
    const pos = r.alongZ ? [r.line, r.y - cfg.railHeight / 2, mid] : [mid, r.y - cfg.railHeight / 2, r.line];
    const scale = r.alongZ ? [cfg.railWidth, cfg.railHeight, len] : [len, cfg.railHeight, cfg.railWidth];
    out.rails.push(new THREE.Matrix4().compose(new THREE.Vector3(...pos), id, new THREE.Vector3(...scale)));
  });
  heads.forEach((h) => {
    const p = new THREE.Vector3(...h.position);
    const stemLen = h.mount[1] - cfg.railHeight - p.y;
    out.stems.push(new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y + stemLen / 2, p.z), id, new THREE.Vector3(1, stemLen, 1)));
    const dir = new THREE.Vector3(...h.target).sub(p).normalize();
    const body = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().negate());
    out.bodies.push(new THREE.Matrix4().compose(p, body, new THREE.Vector3(1, 1, 1)));
    const lensPos = p.clone().addScaledVector(dir, cfg.headLength / 2 + 0.002);
    out.lenses.push(new THREE.Matrix4().compose(lensPos, new THREE.Quaternion().setFromUnitVectors(Z, dir), new THREE.Vector3(1, 1, 1)));
  });
  return out;
}

/**
 * Continuous matte-black ceiling tracks with adjustable heads physically aimed
 * at every exhibit and plinth. Pure geometry (4 instanced draw calls): the light
 * they "throw" is the baked WallWashDecals, so heads cost nothing per pixel.
 */
export function TrackLighting() {
  const cfg = LIGHTING_CONFIG.track;
  const layout = useMemo(() => buildTrackLayout(), []);
  const matrices = useMemo(() => buildMatrices(layout, cfg), [layout, cfg]);
  const railsRef = useRef(null);
  const stemsRef = useRef(null);
  const bodiesRef = useRef(null);
  const lensesRef = useRef(null);
  const res = useMemo(
    () => ({
      box: new THREE.BoxGeometry(1, 1, 1),
      stem: new THREE.CylinderGeometry(0.012, 0.012, 1, 6),
      body: new THREE.CylinderGeometry(cfg.headRadius, cfg.headRadius * 0.82, cfg.headLength, 14),
      lens: new THREE.CircleGeometry(cfg.headRadius * 0.78, 14),
      metal: new THREE.MeshStandardMaterial({ color: cfg.color, metalness: 0.6, roughness: 0.45 }),
      lensMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.lensColor).multiplyScalar(cfg.lensEmissive) }),
    }),
    [cfg]
  );

  useLayoutEffect(() => {
    const refs = { rails: railsRef, stems: stemsRef, bodies: bodiesRef, lenses: lensesRef };
    Object.entries(refs).forEach(([k, ref]) => {
      const mesh = ref.current;
      matrices[k].forEach((m, i) => mesh.setMatrixAt(i, m));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [matrices]);
  useLayoutEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);

  return (
    <group>
      <instancedMesh ref={railsRef} args={[res.box, res.metal, matrices.rails.length]} matrixAutoUpdate={false} />
      <instancedMesh ref={stemsRef} args={[res.stem, res.metal, matrices.stems.length]} matrixAutoUpdate={false} />
      <instancedMesh ref={bodiesRef} args={[res.body, res.metal, matrices.bodies.length]} matrixAutoUpdate={false} />
      <instancedMesh ref={lensesRef} args={[res.lens, res.lensMat, matrices.lenses.length]} matrixAutoUpdate={false} />
    </group>
  );
}
