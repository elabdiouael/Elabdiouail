'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useMoodStore } from '@/store/useMoodStore';
import { motionAllowed } from '../hooks/useMotionPrefs';
import { buildMedallion } from './medallionGeometry';

const H = PORTFOLIO2D_CONFIG.webgl.hero;
const { damp } = THREE.MathUtils;

const ceramic = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.2 });

/**
 * Glazed zellige medallion + brass astrolabe rings. Tilts toward the pointer
 * (damped), can be dragged to spin, and warms its brass at night.
 */
export function Medallion({ pointer, drag }) {
  const group = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);
  const parts = useMemo(() => buildMedallion(H), []);
  const mats = useMemo(() => ({
    blue: ceramic(H.colors.blue),
    emerald: ceramic(H.colors.emerald),
    travertine: new THREE.MeshPhysicalMaterial({ color: H.colors.travertine, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
    brass: new THREE.MeshStandardMaterial({ color: H.colors.brass, metalness: 1, roughness: 0.28, emissive: H.colors.brass, emissiveIntensity: 0 }),
  }), []);
  const ring = useMemo(() => new THREE.TorusGeometry(H.ringRadius, H.ringTube, 12, 160), []);

  useEffect(() => () => {
    parts.dispose();
    ring.dispose();
    Object.values(mats).forEach((m) => m.dispose());
  }, [parts, ring, mats]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const live = motionAllowed();
    const t = state.clock.elapsedTime;
    const mood = useMoodStore.getState().mood;
    const brass = ringA.current.material; // shared by all three rings
    brass.emissiveIntensity = damp(brass.emissiveIntensity, H.brassGlow[mood], 3, delta);
    g.rotation.x = damp(g.rotation.x, -pointer.current.y * H.tiltMax, H.damp, delta);
    g.rotation.y = damp(g.rotation.y, pointer.current.x * H.tiltMax + drag.current, H.damp, delta);
    if (!live) return;
    g.rotation.z += delta * H.spin * 0.25;
    ringA.current.rotation.set(1.1 + Math.sin(t * 0.3) * 0.1, t * H.spin * 2, 0);
    ringB.current.rotation.set(-0.6, 0.9 + Math.cos(t * 0.25) * 0.12, t * H.spin * 1.4);
  });

  return (
    <group ref={group}>
      <mesh geometry={parts.plate} material={mats.travertine} position-z={-0.06} />
      <mesh geometry={parts.star} material={mats.blue} position-z={0.05} />
      <mesh geometry={parts.inset} material={mats.travertine} position-z={0.12} />
      {parts.placements.map((p, i) => (
        <mesh key={i} geometry={parts.lozenge} material={p.tone ? mats.emerald : mats.blue} position={p.position} rotation={p.rotation} />
      ))}
      <mesh geometry={ring} material={mats.brass} scale={0.9} />
      <mesh ref={ringA} geometry={ring} material={mats.brass} />
      <mesh ref={ringB} geometry={ring} material={mats.brass} scale={1.1} />
    </group>
  );
}
