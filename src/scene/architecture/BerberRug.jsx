'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getRugPBR } from '@/lib/createPBRMaterials';
import { createBeveledRugGeometry } from '@/lib/createSculptedGeometries';

/**
 * Tactile Berber/Kilim rug: real beveled slab, woven wool micro-bump normal,
 * matte wool (no plastic specular) with soft sheen, instanced tassels on both short ends.
 */
export function BerberRug({ position, size }) {
  const { floorLayers, rug } = SCENE_CONFIG;
  const [width, depth] = size;
  const rugPBR = useMemo(() => getRugPBR(), []);
  const geometry = useMemo(
    () => createBeveledRugGeometry(width, depth, floorLayers.rugThickness),
    [width, depth, floorLayers.rugThickness]
  );
  const tasselGeo = useMemo(
    () => new THREE.BoxGeometry(rug.tasselLength, rug.tasselThickness, rug.tasselWidth),
    [rug.tasselLength, rug.tasselThickness, rug.tasselWidth]
  );
  const tasselRef = useRef(null);
  const count = rug.tasselCount * 2;

  useLayoutEffect(() => {
    const inst = tasselRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    const usable = depth - 0.16;
    let i = 0;
    [-1, 1].forEach((side) => {
      for (let k = 0; k < rug.tasselCount; k += 1) {
        const jitter = Math.sin(k * 12.9898 + side) * 0.5;
        dummy.position.set(
          side * (width / 2 + rug.tasselLength / 2 - 0.004),
          rug.tasselThickness / 2,
          -usable / 2 + (k / (rug.tasselCount - 1)) * usable
        );
        dummy.rotation.set(0, jitter * 0.18, 0);
        dummy.scale.set(0.85 + Math.abs(jitter) * 0.3, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        i += 1;
      }
    });
    inst.instanceMatrix.needsUpdate = true;
  }, [width, depth, rug.tasselCount, rug.tasselLength, rug.tasselThickness]);

  useEffect(
    () => () => {
      geometry.dispose();
      tasselGeo.dispose();
    },
    [geometry, tasselGeo]
  );

  return (
    <group position={position}>
      <mesh geometry={geometry} position={[0, floorLayers.rugThickness / 2, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={rugPBR.map || null}
          normalMap={rugPBR.normalMap || null}
          normalScale={[rug.normalScale, rug.normalScale]}
          roughness={rug.roughness}
          metalness={0}
          specularIntensity={0.15}
          sheen={rug.sheen}
          sheenRoughness={rug.sheenRoughness}
          sheenColor={rug.sheenColor}
        />
      </mesh>
      <instancedMesh ref={tasselRef} args={[tasselGeo, null, count]} receiveShadow>
        <meshStandardMaterial color={rug.tasselColor} roughness={0.95} />
      </instancedMesh>
    </group>
  );
}
