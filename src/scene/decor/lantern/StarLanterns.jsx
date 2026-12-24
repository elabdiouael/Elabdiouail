'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DETAILS } from '@/config/details.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { moodState } from '@/lib/moodState';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { buildLantern, createPiercedTexture } from './lanternGeometry';
import { createStarLightMaterial } from './starLightMaterial';

const { items, ceilingY, colors, flame, stars } = DETAILS.lanterns;
const HOOK = 0.24;
const TURN = { '-z': [0, Math.PI, 0], '+x': [0, Math.PI / 2, 0], '-y': [Math.PI / 2, 0, 0] };
const m = new THREE.Matrix4();
const q = new THREE.Quaternion();
const up = new THREE.Vector3(0, 1, 0);
const noRay = () => null;

function buildWalls() {
  return mergeGeometries(stars.walls.map(({ center, size, facing }) => {
    const [x, y, z] = TURN[facing];
    return new THREE.PlaneGeometry(...size).rotateX(x).rotateY(y).rotateZ(z).translate(...center);
  }));
}

function build() {
  const holes = createPiercedTexture();
  return {
    ...buildLantern(), holes, walls: buildWalls(),
    brass: new THREE.MeshStandardMaterial({ color: colors.brass, metalness: 1, roughness: 0.34 }),
    pierced: new THREE.MeshStandardMaterial({ color: colors.brass, metalness: 1, roughness: 0.34, alphaMap: holes, alphaTest: 0.5, alphaToCoverage: true, flatShading: true }),
    glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(colors.flame).multiplyScalar(flame) }),
    light: createStarLightMaterial(stars, items[0].position),
  };
}

/** Three pierced brass lanterns turning slowly over the reading corner, and the stars they throw. */
export function StarLanterns() {
  const reduced = useReducedMotionRef();
  const level = useQualityPreset().composer ? stars.composed : stars.direct;
  const r = useMemo(() => build(), []);
  const group = useRef(null);
  const walls = useRef(null);
  useEffect(() => () => Object.values(r).forEach((x) => x.dispose()), [r]);

  const place = (turn) => group.current.children.forEach((mesh) => {
    items.forEach(({ position: [x, y, z], scale }, i) => {
      const chain = mesh.geometry === r.chain;
      const hookY = y + HOOK * scale;
      q.setFromAxisAngle(up, turn * (i % 2 ? -1 : 1) + i);
      m.compose(new THREE.Vector3(x, chain ? hookY : y, z), i ? q : q.setFromAxisAngle(up, turn), chain ? new THREE.Vector3(1, ceilingY - hookY, 1) : new THREE.Vector3(scale, scale, scale));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  useLayoutEffect(() => {
    place(0);
    group.current.children.forEach((mesh) => mesh.computeBoundingSphere());
  });

  useFrame(({ clock }) => {
    const { uColor, uTurn } = walls.current.material.uniforms;
    uColor.value.set(stars.color).multiplyScalar(level.day + level.evening * moodState.glow);
    if (reduced.current) return;
    const turn = stars.swing * Math.sin((clock.elapsedTime * 2 * Math.PI) / stars.period);
    uTurn.value = turn;
    place(turn);
  });

  return (
    <ZoneGroup at={[items[0].position[0], items[0].position[2]]}>
      <group ref={group}>
        {[['solid', 'brass'], ['belly', 'pierced'], ['glass', 'glow'], ['chain', 'brass']].map(([geometry, material]) => (
          <instancedMesh key={geometry} args={[r[geometry], r[material], items.length]} raycast={noRay} />
        ))}
      </group>
      <mesh ref={walls} geometry={r.walls} material={r.light} renderOrder={1} raycast={noRay} />
    </ZoneGroup>
  );
}
