'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';
import { getGlassMaterial, getSteelMaterial } from '@/scene/materials/sharedMaterials';

/**
 * Glazed skylight capping the recessed atrium well: slim steel grid plus vertical
 * louver baffles that stripe the golden sun pool on the travertine (both one
 * instanced draw; the baffles cast into the baked sun shadow map).
 */
export function Skylight() {
  const { skylight, atriumHeight } = MUSEUM;
  const y = atriumHeight + skylight.wellDepth;
  const w = skylight.x[1] - skylight.x[0];
  const d = skylight.z[1] - skylight.z[0];
  const cx = (skylight.x[0] + skylight.x[1]) / 2;
  const cz = (skylight.z[0] + skylight.z[1]) / 2;
  const b = skylight.baffles;
  const ref = useRef(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const parts = useMemo(() => {
    const list = [-d / 4, 0, d / 4].map((oz) => ({ pos: [0, -0.04, oz], size: [w, 0.08, 0.05] }));
    list.push({ pos: [0, -0.04, 0], size: [0.05, 0.08, d] });
    const n = Math.floor(w / b.pitch);
    for (let i = 1; i < n; i += 1) {
      list.push({ pos: [-w / 2 + i * b.pitch, -0.08 - b.depth / 2, 0], size: [b.thickness, b.depth, d - 0.02] });
    }
    return list;
  }, [w, d, b]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    parts.forEach((p, i) => ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(...p.pos), q, new THREE.Vector3(...p.size))));
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [parts]);

  return (
    <group position={[cx, y, cz]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={getGlassMaterial()} renderOrder={2}>
        <planeGeometry args={[w, d]} />
      </mesh>
      <instancedMesh ref={ref} args={[geometry, getSteelMaterial(), parts.length]} castShadow />
    </group>
  );
}
