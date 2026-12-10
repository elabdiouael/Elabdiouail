'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Glass-and-bronze display vitrine on the skills plinth: a slowly rotating,
 * internally lit "spatial node" artifact (wireframe icosahedron lattice, glowing
 * core and two orbit rings) under a low-iron glass hood with a warm uplight.
 */
export function SkillsVitrine({ width }) {
  const v = SCENE_CONFIG.skills.vitrine;
  const spin = useRef(null);
  const res = useMemo(
    () => ({
      lattice: new THREE.IcosahedronGeometry(v.artifactRadius, 1),
      core: new THREE.IcosahedronGeometry(v.artifactRadius * 0.32, 2),
      ring: new THREE.TorusGeometry(v.artifactRadius * 1.25, 0.004, 6, 64),
      latticeMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(v.latticeColor).multiplyScalar(1.6), wireframe: true, toneMapped: false }),
      coreMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(v.coreColor).multiplyScalar(v.coreIntensity), toneMapped: false }),
      ringMat: new THREE.MeshStandardMaterial({ color: v.frameColor, metalness: 0.9, roughness: 0.3 }),
    }),
    [v],
  );
  useEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);

  useFrame((_, dt) => {
    const g = spin.current;
    if (!g) return;
    g.rotation.y += v.spinSpeed * Math.min(dt, 0.1);
    g.children[2].rotation.x += v.spinSpeed * 0.7 * Math.min(dt, 0.1);
  });

  const w = width - v.inset * 2;
  const frame = v.frame;
  const h = v.height;
  return (
    <group position={[0, 0, v.z]}>
      {/* Bronze base tray with a warm uplight lens. */}
      <mesh position={[0, frame / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, frame, v.depth]} />
        <meshStandardMaterial color={v.frameColor} metalness={0.85} roughness={0.35} />
      </mesh>
      <mesh position={[0, frame + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[v.artifactRadius * 0.9, 32]} />
        <meshBasicMaterial color={new THREE.Color(v.uplightColor).multiplyScalar(1.8)} toneMapped={false} />
      </mesh>
      {/* Low-iron glass hood (no transmission pass). */}
      <mesh position={[0, frame + h / 2, 0]} renderOrder={2}>
        <boxGeometry args={[w, h, v.depth]} />
        <meshPhysicalMaterial color="#eef3f2" transparent opacity={v.glassOpacity} roughness={0.05} clearcoat={1} envMapIntensity={1.7} depthWrite={false} />
      </mesh>
      <mesh position={[0, frame + h + frame / 4, 0]} castShadow>
        <boxGeometry args={[w + 0.01, frame / 2, v.depth + 0.01]} />
        <meshStandardMaterial color={v.frameColor} metalness={0.85} roughness={0.35} />
      </mesh>
      {/* The rotating artifact (kept out of static merging). */}
      <group ref={spin} position={[0, frame + h * 0.5, 0]} userData={{ noMerge: true }}>
        <mesh geometry={res.lattice} material={res.latticeMat} userData={{ noMerge: true }} />
        <mesh geometry={res.core} material={res.coreMat} userData={{ noMerge: true }} />
        <mesh geometry={res.ring} material={res.ringMat} rotation={[Math.PI / 2.6, 0, 0]} userData={{ noMerge: true }} />
      </group>
      <pointLight position={[0, frame + 0.08, 0]} color={v.uplightColor} intensity={v.lightIntensity} distance={v.lightDistance} decay={2} />
    </group>
  );
}
