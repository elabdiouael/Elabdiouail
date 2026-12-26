'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CARPET } from '@/config/carpet.config';
import { ROBOT } from '@/config/robot.config';
import { carpetPose } from '@/lib/carpet/carpetPose';
import { radialTexture } from '@/lib/radialTexture';

const { size, opacity, fade, lift } = CARPET.shadow;

/** Soft shadow on the floor below the carpet, fainter the higher it flies. */
export function CarpetShadow() {
  const mesh = useRef(null);
  const { map, plane, material } = useMemo(() => {
    const spot = radialTexture(ROBOT.shadow.textureSize);
    return {
      map: spot,
      plane: new THREE.PlaneGeometry(...size).rotateX(-Math.PI / 2),
      material: new THREE.MeshBasicMaterial({ map: spot, color: '#000000', transparent: true, depthWrite: false }),
    };
  }, []);
  useEffect(() => () => [map, plane, material].forEach((r) => r.dispose()), [map, plane, material]);
  useLayoutEffect(() => mesh.current.layers.set(ROBOT.layer), []);

  useFrame(() => {
    const { x, y, z, yaw, floor, shown } = carpetPose;
    mesh.current.position.set(x, floor + lift, z);
    mesh.current.rotation.y = yaw;
    mesh.current.material.opacity = opacity * shown * Math.max(0, 1 - (y - floor) / fade);
  });

  return <mesh ref={mesh} geometry={plane} material={material} renderOrder={1} raycast={() => null} />;
}
