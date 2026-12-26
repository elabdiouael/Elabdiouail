'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { radialTexture } from '@/lib/radialTexture';

/**
 * Soft contact shadow and the pool of light under the hovering robot: two decals.
 * (It never enters the sun shadow map, which is only rendered once.)
 */
export function RobotShadow({ groupRef }) {
  const res = useMemo(() => {
    const { radius, opacity, glowOpacity, textureSize } = ROBOT.shadow;
    const map = radialTexture(textureSize);
    const base = { map, transparent: true, depthWrite: false };
    return {
      map,
      plane: new THREE.PlaneGeometry(radius * 2, radius * 2).rotateX(-Math.PI / 2),
      shadow: new THREE.MeshBasicMaterial({ ...base, color: '#000000', opacity }),
      glow: new THREE.MeshBasicMaterial({ ...base, color: ROBOT.colors.glow, opacity: glowOpacity, blending: THREE.AdditiveBlending }),
    };
  }, []);
  useEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);
  return (
    <group ref={groupRef}>
      <mesh geometry={res.plane} material={res.shadow} renderOrder={1} />
      <mesh geometry={res.plane} material={res.glow} renderOrder={2} position={[0, 0.002, 0]} scale={0.6} />
    </group>
  );
}
