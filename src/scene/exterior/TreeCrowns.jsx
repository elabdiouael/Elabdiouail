'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';
import { windifyMaterial } from '@/scene/atmosphere/windSway';

const fract = (v) => v - Math.floor(v);
const rand = (i, s) => fract(Math.sin(i * 127.1 + s * 311.7) * 43758.5453);

/** Lumpy low-poly crown: an icosphere with deterministic radial noise (soft leafy silhouette). */
function crownGeometry() {
  const ico = new THREE.IcosahedronGeometry(1, 2);
  ico.deleteAttribute('normal');
  ico.deleteAttribute('uv');
  // Weld the icosphere so the displaced crown shades smooth instead of faceted.
  const g = mergeVertices(ico);
  ico.dispose();
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 1) {
    v.fromBufferAttribute(p, i);
    const n = 0.82 + 0.3 * rand(Math.round((v.x + 2) * 37) + Math.round((v.y + 2) * 53) * 7 + Math.round((v.z + 2) * 19) * 13, 3);
    v.multiplyScalar(n);
    v.y *= 0.82;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** Layered dark-green tree crowns rising behind the cedar screen, swaying gently (~5k tris, 1 draw). */
export function TreeCrowns() {
  const cr = MUSEUM.courtyard.crowns;
  const groundY = MUSEUM.courtyard.groundY;
  const colors = ATMOSPHERE.courtyard.crownColors;
  const ref = useRef(null);
  const res = useMemo(() => ({
    geometry: crownGeometry(),
    material: windifyMaterial(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, envMapIntensity: 0.4 }), groundY + 2.4),
  }), [groundY]);
  useEffect(() => () => { res.geometry.dispose(); res.material.dispose(); }, [res]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const col = new THREE.Color();
    for (let i = 0; i < cr.count; i += 1) {
      const x = cr.x[0] + ((i + rand(i, 1) * 0.8) / cr.count) * (cr.x[1] - cr.x[0]);
      const z = cr.z[0] + rand(i, 2) * (cr.z[1] - cr.z[0]);
      const y = cr.y[0] + rand(i, 3) * (cr.y[1] - cr.y[0]);
      const r = cr.radius[0] + rand(i, 4) * (cr.radius[1] - cr.radius[0]);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand(i, 5) * Math.PI * 2);
      ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(x, groundY + y, z), q, new THREE.Vector3(r, r, r)));
      ref.current.setColorAt(i, col.set(colors[i % colors.length]));
    }
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.instanceColor.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [cr, groundY, colors]);

  return <instancedMesh ref={ref} args={[res.geometry, res.material, cr.count]} receiveShadow raycast={() => null} />;
}
