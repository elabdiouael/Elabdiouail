'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { buildTrackFixtures } from '@/scene/lighting/trackLayout';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';

const UP = new THREE.Vector3(0, 1, 0);

/** Spot whose target is a fixed world point (target baked once, no per-frame work). */
function TrackSpot({ position, target, cfg }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const light = ref.current;
    if (!light) return;
    light.target.position.set(...target);
    light.target.updateMatrixWorld();
  }, [target]);
  return (
    <spotLight ref={ref} position={position} color={cfg.color} intensity={cfg.intensity} angle={cfg.angle}
      penumbra={cfg.penumbra} distance={cfg.distance} decay={cfg.decay} />
  );
}

/**
 * Matte-black gallery track heads (instanced bodies, stems and glowing lenses)
 * aimed at every exhibit, each with a non-shadow-casting ~3000K spotlight.
 */
export function TrackLighting() {
  const cfg = LIGHTING_CONFIG.track;
  const fixtures = useMemo(() => buildTrackFixtures(), []);
  const bodyRef = useRef(null);
  const stemRef = useRef(null);
  const lensRef = useRef(null);
  const geos = useMemo(
    () => ({
      body: new THREE.CylinderGeometry(cfg.fixtureRadius, cfg.fixtureRadius * 0.85, cfg.fixtureLength, 16),
      stem: new THREE.CylinderGeometry(0.008, 0.008, 1, 6),
      lens: new THREE.CircleGeometry(cfg.fixtureRadius * 0.8, 16),
    }),
    [cfg]
  );
  const lensMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: cfg.lensColor, emissive: cfg.lensColor, emissiveIntensity: cfg.lensEmissive }),
    [cfg]
  );

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const dir = new THREE.Vector3();
    fixtures.forEach((f, i) => {
      const p = new THREE.Vector3(...f.position);
      dir.set(...f.target).sub(p).normalize();
      // Cylinder axis (+Y) points back up the beam; lens faces along the beam.
      q.setFromUnitVectors(UP, dir.clone().negate());
      bodyRef.current.setMatrixAt(i, m.compose(p, q, new THREE.Vector3(1, 1, 1)));
      const lensPos = p.clone().addScaledVector(dir, cfg.fixtureLength / 2 + 0.002);
      const lq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
      lensRef.current.setMatrixAt(i, m.compose(lensPos, lq, new THREE.Vector3(1, 1, 1)));
      const stemLen = f.ceiling - f.position[1];
      stemRef.current.setMatrixAt(i, m.compose(new THREE.Vector3(p.x, p.y + stemLen / 2, p.z), new THREE.Quaternion(), new THREE.Vector3(1, stemLen, 1)));
    });
    [bodyRef, stemRef, lensRef].forEach((r) => {
      r.current.instanceMatrix.needsUpdate = true;
      r.current.computeBoundingSphere();
    });
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
      lensMat.dispose();
    };
  }, [fixtures, geos, lensMat, cfg]);

  const steel = getSteelMaterial();
  return (
    <group>
      <instancedMesh ref={bodyRef} args={[geos.body, steel, fixtures.length]} castShadow />
      <instancedMesh ref={stemRef} args={[geos.stem, steel, fixtures.length]} />
      <instancedMesh ref={lensRef} args={[geos.lens, lensMat, fixtures.length]} />
      {fixtures.map((f) => (
        <TrackSpot key={f.key} position={f.position} target={f.target} cfg={cfg} />
      ))}
    </group>
  );
}
