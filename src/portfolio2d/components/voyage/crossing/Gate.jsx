'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { VOYAGE } from '@/config/voyage.config';
import { STOPS } from '@/portfolio2d/components/voyage/path';
import { crossing, THROUGH } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { buildGate, buildOpening } from '@/portfolio2d/components/voyage/crossing/gateGeometry';
import { gateFragment, gateVertex } from '@/portfolio2d/components/voyage/crossing/gateShader';
import { frameAt, laneAt } from '@/portfolio2d/components/voyage/crossing/lane';

const { frames, gates, portal, size, tiles } = CROSSING;
const aside = new THREE.Vector2();

/** Its colours: two glazes of the world it leaves, the accent and the light of the world it leads to. */
const glazes = (from) => [STOPS[from].bodies[0].colors[1], STOPS[from + 1].accent, STOPS[from + 1].bodies[0].colors[1], '#fbf3e2'].map((c) => new THREE.Color(c));

/** The row of frames and stones of one crossing, and the opening through which the next world shows. */
export function Gate({ from, isTouch, upright }) {
  const row = useRef(null);
  const opening = useRef(null);
  const { shape, twist } = gates[from];
  const span = upright ? size.upright : size.wide;
  const geometry = useMemo(() => ({ row: buildGate(shape, isTouch, span), opening: buildOpening(shape) }), [shape, isTouch, span]);
  const material = useMemo(() => ({
    row: new THREE.ShaderMaterial({
      vertexShader: gateVertex, fragmentShader: gateFragment, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
      uniforms: {
        uCenters: { value: Array.from({ length: frames }, () => new THREE.Vector3()) }, uSize: { value: new THREE.Vector2() }, uTwist: { value: twist },
        uOpen: { value: 0 }, uYield: { value: CROSSING.yield }, uTile: { value: tiles.size }, uTime: { value: 0 }, uFade: { value: 1 }, uColors: { value: glazes(from) },
      },
    }),
    opening: new THREE.MeshBasicMaterial({
      colorWrite: false, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      stencilWrite: true, stencilRef: THROUGH, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
    }),
  }), [from, twist]);
  useEffect(() => () => [geometry, material].forEach((set) => Object.values(set).forEach((x) => x.dispose())), [geometry, material]);

  useFrame(({ clock }) => {
    const { open, through } = crossing;
    const shown = crossing.from === from && open > 0.01;
    row.current.visible = shown;
    opening.current.visible = shown && !through && open > 0.5;
    if (!shown) return;
    const u = row.current.material.uniforms;
    u.uCenters.value.forEach((c, i) => {
      const d = frameAt(i);
      laneAt(from, d, upright, aside);
      c.set(aside.x, aside.y, -from * VOYAGE.leg - d);
    });
    u.uSize.value.set(...span);
    u.uOpen.value = open;
    u.uTime.value = clock.elapsedTime;
    const last = u.uCenters.value[frames - 1];
    const grown = THREE.MathUtils.smoothstep(open, 0.72, 1);
    const way = THREE.MathUtils.smoothstep(crossing.done, portal - CROSSING.yield, portal);
    opening.current.position.copy(last);
    opening.current.rotation.z = twist;
    opening.current.scale.set(span[0], span[1], 1).multiplyScalar(grown * (1 + way * way * 0.12));
  });

  return (
    <>
      <mesh ref={opening} geometry={geometry.opening} material={material.opening} frustumCulled={false} renderOrder={-200} visible={false} />
      <mesh ref={row} geometry={geometry.row} material={material.row} frustumCulled={false} renderOrder={-from * 4 - 2} visible={false} />
    </>
  );
}
