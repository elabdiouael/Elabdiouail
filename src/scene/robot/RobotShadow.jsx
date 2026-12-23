'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';

function radialTexture(size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  [[0, 1], [0.35, 0.62], [0.7, 0.16], [1, 0]].forEach(([at, a]) => g.addColorStop(at, `rgba(255,255,255,${a})`));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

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
