'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

/** Thick beveled limestone slabs "floating" over the reflecting pool (one instanced draw). */
export function PoolSlabs() {
  const c = MUSEUM.courtyard;
  const w = ATMOSPHERE.courtyard.water;
  const ref = useRef(null);
  const geometry = useMemo(() => new RoundedBoxGeometry(w.slab[0], w.slab[1], w.slab[2], 2, 0.012), [w.slab]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    // Top sits 4 cm above the water; the shadow gap under it sells the float.
    const y = c.water.y + 0.04 - w.slab[1] / 2;
    c.poolSlabs.forEach(([x, z, rot], i) => {
      m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, rot), new THREE.Vector3(1, 1, 1));
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [c, w.slab]);

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, c.poolSlabs.length]} castShadow receiveShadow>
      <SurfaceMaterial finish="stone" color={w.slabColor} roughness={0.62} />
    </instancedMesh>
  );
}
