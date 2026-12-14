'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '../hooks/useMotionPrefs';
import { tileColor, tileGeometry, tileTilt } from './reliefTiles';

const R = PORTFOLIO2D_CONFIG.webgl.relief;
const C = PORTFOLIO2D_CONFIG.webgl.hero.colors;
export const RELIEF_TILT = -0.62;
const pitch = R.tile + R.gap;
const width = R.cols * pitch;
const height = R.rows * pitch;

/**
 * Instanced glazed tile field: the cursor raises a soft wave of tiles and a
 * slow idle swell keeps specular glints travelling across the glaze.
 */
export function ReliefTiles() {
  const mesh = useRef(null);
  const size = useThree((s) => s.size);
  const get = useThree((s) => s.get);
  const hit = useRef(new THREE.Vector3(999, 999, 0));
  const lift = useRef(new Float32Array(R.cols * R.rows));
  const geo = useMemo(() => tileGeometry(R.tile, 0.05), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.25 }), []);
  const tmp = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color(), plane: new THREE.Plane(new THREE.Vector3(0, Math.sin(-RELIEF_TILT), Math.cos(-RELIEF_TILT)), 0), ray: new THREE.Raycaster() }), []);

  useEffect(() => {
    const cam = get().camera;
    cam.zoom = size.width / (width * 1.02);
    cam.updateProjectionMatrix();
  }, [get, size.width]);

  useEffect(() => {
    const m = mesh.current;
    for (let i = 0; i < R.cols * R.rows; i += 1) m.setColorAt(i, tmp.c.set(tileColor(i % R.cols, Math.floor(i / R.cols), C)));
    m.instanceColor.needsUpdate = true;
    return () => {
      geo.dispose();
      mat.dispose();
    };
  }, [geo, mat, tmp]);

  useFrame((state, delta) => {
    const m = mesh.current;
    const live = motionAllowed();
    tmp.ray.setFromCamera(state.pointer, state.camera);
    if (!tmp.ray.ray.intersectPlane(tmp.plane, hit.current)) hit.current.set(999, 999, 0);
    const t = state.clock.elapsedTime;
    const cos = Math.cos(RELIEF_TILT);
    for (let i = 0; i < R.cols * R.rows; i += 1) {
      const col = i % R.cols;
      const row = Math.floor(i / R.cols);
      const x = (col + 0.5) * pitch - width / 2;
      const y = (row + 0.5) * pitch - height / 2;
      const d2 = (x - hit.current.x) ** 2 + (y - hit.current.y / cos) ** 2;
      const target = live ? R.waveHeight * Math.exp(-d2 / (R.radius * R.radius)) + Math.sin(t * 0.8 + col * 0.35 + row * 0.6) * 0.008 : 0;
      lift.current[i] = THREE.MathUtils.damp(lift.current[i], target, R.damp, delta);
      const [tx, ty] = tileTilt(i);
      const k = lift.current[i] / R.waveHeight;
      tmp.o.position.set(x, y, lift.current[i]);
      tmp.o.rotation.set(tx + (hit.current.y / cos - y) * k * 0.25, ty - (hit.current.x - x) * k * 0.25, 0);
      tmp.o.updateMatrix();
      m.setMatrixAt(i, tmp.o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group rotation-x={RELIEF_TILT}>
      <mesh position-z={-0.04}>
        <planeGeometry args={[width + 0.1, height + 0.1]} />
        <meshStandardMaterial color="#e9e2d4" roughness={0.95} />
      </mesh>
      <instancedMesh ref={mesh} args={[geo, mat, R.cols * R.rows]} />
    </group>
  );
}

export const RELIEF_ASPECT = width / (height * Math.cos(RELIEF_TILT));
