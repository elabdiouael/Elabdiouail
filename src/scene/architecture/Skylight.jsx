'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getGlassMaterial, getSteelMaterial } from '@/scene/materials/sharedMaterials';
import { buildSkylightParts } from './geometry/skylightLayout';

/**
 * Glazed skylight capping a recessed ceiling well: slim steel grid plus louver
 * baffles that stripe the sun pool below (both one instanced draw; the baffles
 * cast into the static sun shadow map).
 */
export function Skylight({ skylight }) {
  const { center, size, parts } = useMemo(() => buildSkylightParts(skylight), [skylight]);
  const ref = useRef(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    parts.forEach((p, i) => ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(...p.pos), q, new THREE.Vector3(...p.size))));
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [parts]);

  return (
    <group>
      <mesh position={center} rotation={[Math.PI / 2, 0, 0]} material={getGlassMaterial()} renderOrder={2}>
        <planeGeometry args={size} />
      </mesh>
      <instancedMesh ref={ref} args={[geometry, getSteelMaterial(), parts.length]} castShadow />
    </group>
  );
}
