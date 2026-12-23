'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DETAILS } from '@/config/details.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { useVisitorStore } from '@/store/useVisitorStore';
import { createSteamMaterial } from './steamMaterial';
import { buildBands, buildGlasses, buildMint, buildPot, buildTea, buildTray } from './teaGeometry';
import { createPouring, updatePouring } from './teaPouring';

const T = DETAILS.tea;
const { colors, glass: G, glasses, tray, steam } = T;
const noRay = () => null;

function build() {
  const metal = (color, roughness) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 1 });
  return {
    tray: buildTray(), pot: buildPot(), glasses: buildGlasses(colors.glasses), bands: buildBands(), tea: buildTea(), mint: buildMint(),
    stream: new THREE.CylinderGeometry(T.pour.streamRadius * 0.6, T.pour.streamRadius, 1, 8).translate(0, 0.5, 0),
    card: new THREE.PlaneGeometry(steam.width, steam.height).translate(0, steam.height / 2, 0),
    silver: metal(colors.silver, 0.2),
    gold: metal(colors.gold, 0.28),
    clear: new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.42, roughness: 0.06, depthWrite: false, side: THREE.DoubleSide }),
    liquid: new THREE.MeshStandardMaterial({ color: colors.tea, roughness: 0.12, emissive: colors.tea, emissiveIntensity: 0.18 }),
    leaf: new THREE.MeshStandardMaterial({ color: colors.mint, roughness: 0.6 }),
    vapour: createSteamMaterial(steam.opacity),
  };
}

/** Mint tea in the lounge: it steams on its tray, and pours itself for whoever takes a chair. */
export function TeaService() {
  const reduced = useReducedMotionRef();
  const r = useMemo(() => build(), []);
  const pot = useRef(null);
  const stream = useRef(null);
  const tea = useRef(null);
  const vapour = useRef(null);
  const pouring = useRef(createPouring());
  useEffect(() => () => Object.values(r).forEach((x) => x.dispose()), [r]);

  useEffect(() => useVisitorStore.subscribe((s, prev) => {
    if (s.seatStage === prev.seatStage || getSeat(s.seatId ?? prev.seatId)?.zone !== 'lounge') return;
    const p = pouring.current;
    if (s.seatStage === 'seated') Object.assign(p, reduced.current ? { level: G.full } : { time: 0, level: G.empty });
  }), [reduced]);

  useFrame((_, delta) => {
    updatePouring(pouring.current, { pot: pot.current, stream: stream.current, tea: tea.current }, delta);
    if (!reduced.current) vapour.current.material.uniforms.uTime.value += delta * steam.speed;
  });

  return (
    <ZoneGroup at={[T.position[0], T.position[2]]}>
      <group position={T.position} rotation={[0, T.rotY, 0]} scale={T.scale}>
        <mesh geometry={r.tray} material={r.silver} raycast={noRay} />
        <mesh ref={pot} geometry={r.pot} material={r.silver} raycast={noRay} />
        <mesh geometry={r.bands} material={r.gold} raycast={noRay} />
        <mesh geometry={r.mint} material={r.leaf} raycast={noRay} />
        {glasses.map(([x, z], i) => (
          <mesh key={x + z} ref={i === 0 ? tea : undefined} geometry={r.tea} material={r.liquid} position={[x, tray.height + 0.002, z]} scale-y={G.height * G.full} raycast={noRay} />
        ))}
        <mesh ref={stream} geometry={r.stream} material={r.liquid} visible={false} raycast={noRay} />
        <mesh geometry={r.glasses} material={r.clear} renderOrder={2} raycast={noRay} />
        <mesh ref={vapour} geometry={r.card} material={r.vapour} position={[glasses[1][0], tray.height + G.height * 0.8, 0]} renderOrder={3} raycast={noRay} />
      </group>
    </ZoneGroup>
  );
}
