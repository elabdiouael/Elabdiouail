'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { buildCarpet } from '@/lib/carpet/carpetGeometry';
import { attachRipple } from '@/lib/carpet/carpetRipple';
import { weaveCarpet } from '@/lib/carpet/carpetTexture';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { flies } from '@/portfolio2d/components/voyage/guide/guideWay';

const { carpet: C } = CROSSING;
const under = new THREE.Vector3();

function weave(dyes) {
  const uniforms = { uWave: { value: 1 }, uClock: { value: 0 } };
  const map = weaveCarpet(dyes);
  // Drawn just before Zelli, after everything the voyage draws.
  const material = new THREE.MeshStandardMaterial({ map, color: new THREE.Color(1, 1, 1).multiplyScalar(C.lamp), roughness: 0.95, side: THREE.DoubleSide, transparent: true });
  attachRipple(material, uniforms);
  return { uniforms, map, material };
}

/** The museum's flying carpet under Zelli's feet, on the ways it does not walk. `rider` = the group of Zelli's body. */
export function GuideCarpet({ rider, golden }) {
  const mesh = useRef(null);
  const geometry = useMemo(() => buildCarpet(), []);
  const cloth = useMemo(() => weave(golden ? 'gold' : 'wool'), [golden]);
  const live = useRef(cloth);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    live.current = cloth;
    return () => [cloth.map, cloth.material].forEach((r) => r.dispose());
  }, [cloth]);

  // After Guide.jsx has placed Zelli.
  useFrame(({ clock }) => {
    const zelli = rider.current;
    mesh.current.visible = zelli.visible && flies(crossing.from);
    if (!mesh.current.visible) return;
    const size = zelli.scale.x;
    const lean = zelli.rotation.z;
    under.set(0, -C.under, -C.back).multiplyScalar(size);
    mesh.current.position.set(zelli.position.x - Math.sin(lean) * under.y, zelli.position.y + Math.cos(lean) * under.y, zelli.position.z + under.z);
    mesh.current.rotation.set(0, Math.PI, lean, 'ZYX');
    mesh.current.scale.setScalar(size);
    live.current.uniforms.uClock.value = clock.elapsedTime;
  });

  return <mesh ref={mesh} geometry={geometry} material={cloth.material} renderOrder={9} frustumCulled={false} visible={false} />;
}
