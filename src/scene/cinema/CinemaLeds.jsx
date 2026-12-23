'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';
import { buildLedLayout } from './geometry/ledLayout';

/** Concealed LED strips (one instanced draw) dimming with the house lights. */
export function CinemaLeds() {
  const { leds } = CINEMA;
  const layout = useMemo(() => buildLedLayout(), []);
  const ref = useRef(null);
  const res = useMemo(() => ({ geometry: new THREE.BoxGeometry(1, 1, 1), material: new THREE.MeshBasicMaterial() }), []);
  const base = useMemo(() => new THREE.Color(leds.color).multiplyScalar(leds.intensity), [leds]);
  useEffect(() => () => { res.geometry.dispose(); res.material.dispose(); }, [res]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    layout.forEach((l, i) => {
      const size = ['x', 'y', 'z'].map((a) => (a === l.axis ? l.length : leds.thickness));
      ref.current.setMatrixAt(i, m.makeScale(...size).setPosition(...l.center));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [layout, leds]);

  useFrame(() => res.material.color.copy(base).multiply(LIGHT_LAYERS.house.value));
  return <instancedMesh ref={ref} args={[res.geometry, res.material, layout.length]} raycast={() => null} />;
}
