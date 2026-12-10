'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MOOD_CONFIG } from '@/config/mood.config';
import { MUSEUM } from '@/config/museum.config';
import { moodState } from '@/lib/moodState';
import { getUplightTexture } from '@/scene/lighting/lightTextures';

/**
 * Ground-recessed warm uplights under each bamboo cluster: an emissive lens in the
 * gravel plus a baked additive light fan washing up the cedar screen (zero light cost).
 */
export function CourtyardUplights() {
  const c = MUSEUM.courtyard;
  const u = ATMOSPHERE.courtyard.uplight;
  const lensRef = useRef(null);
  const fanRef = useRef(null);

  const res = useMemo(() => ({
    lens: new THREE.CircleGeometry(u.lensRadius, 16).rotateX(-Math.PI / 2),
    fan: new THREE.PlaneGeometry(u.width, u.height).translate(0, u.height / 2, 0),
    lensMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(u.color).multiplyScalar(u.lensIntensity), toneMapped: false }),
    fanMat: new THREE.MeshBasicMaterial({
      color: u.color, map: getUplightTexture(128), transparent: true, opacity: u.opacity,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      polygonOffset: true, polygonOffsetFactor: -2,
    }),
  }), [u]);
  useEffect(() => () => ['lens', 'fan', 'lensMat', 'fanMat'].forEach((k) => res[k].dispose()), [res]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const fenceZ = c.fence.z + c.fence.depth + 0.01;
    c.bamboo.forEach((b, i) => {
      lensRef.current.setMatrixAt(i, m.makeTranslation(b.center[0], c.groundY + 0.004, b.center[1] + b.radius + 0.2));
      fanRef.current.setMatrixAt(i, m.makeTranslation(b.center[0], c.groundY, fenceZ));
    });
    [lensRef.current, fanRef.current].forEach((mesh) => {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [c]);

  // Night moods bring the uplights up (fan opacity + lens brightness).
  const applied = useRef(-1);
  useFrame(() => {
    const fan = fanRef.current;
    const lens = lensRef.current;
    if (!fan || !lens || applied.current === moodState.version) return;
    applied.current = moodState.version;
    const k = 1 + moodState.glow * MOOD_CONFIG.glowBoost.uplight;
    fan.material.opacity = u.opacity * k;
    lens.material.color.set(u.color).multiplyScalar(u.lensIntensity * k);
  });

  return (
    <group>
      <instancedMesh ref={lensRef} args={[res.lens, res.lensMat, c.bamboo.length]} raycast={() => null} />
      <instancedMesh ref={fanRef} args={[res.fan, res.fanMat, c.bamboo.length]} renderOrder={1} raycast={() => null} />
    </group>
  );
}
