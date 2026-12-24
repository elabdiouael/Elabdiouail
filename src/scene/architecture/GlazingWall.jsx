'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getGlassMaterial, getSteelMaterial } from '@/scene/materials/sharedMaterials';
import { Solid } from '@/scene/physics/Solid';

/**
 * Floor-to-ceiling architectural glazing along X at z = `z`: one transparent pane
 * (no transmission pass), instanced satin-steel mullions/rails, and a collider.
 */
export function GlazingWall({ z, from, to, height, mullionSpacing, mullion, frameDepth, facing = 1 }) {
  const width = to - from;
  const steel = getSteelMaterial();
  const glass = getGlassMaterial();
  const mullionsRef = useRef(null);

  const bars = useMemo(() => {
    const list = [];
    const count = Math.max(1, Math.round(width / mullionSpacing));
    for (let i = 0; i <= count; i += 1) {
      list.push({ pos: [from + (i / count) * width, height / 2, z], scale: [mullion, height, frameDepth] });
    }
    list.push({ pos: [from + width / 2, mullion / 2, z], scale: [width, mullion, frameDepth] });
    list.push({ pos: [from + width / 2, height - mullion / 2, z], scale: [width, mullion, frameDepth] });
    return list;
  }, [from, width, height, z, mullion, mullionSpacing, frameDepth]);

  useLayoutEffect(() => {
    const mesh = mullionsRef.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    bars.forEach((b, i) => {
      m.compose(new THREE.Vector3(...b.pos), q, new THREE.Vector3(...b.scale));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [bars]);

  const boxGeo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);

  return (
    <group>
      <instancedMesh ref={mullionsRef} args={[boxGeo, steel, bars.length]} castShadow receiveShadow />
      <mesh position={[from + width / 2, height / 2, z + facing * 0.004]} material={glass} renderOrder={2}>
        <planeGeometry args={[width, height]} />
      </mesh>
      <Solid half={[width / 2, height / 2, 0.1]} position={[from + width / 2, height / 2, z]} />
    </group>
  );
}
