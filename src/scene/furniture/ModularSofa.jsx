'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { FURNITURE } from '@/config/furniture.config';
import { buildSofaParts } from './sofaParts';

const PART_SEGMENTS = 3;

/**
 * The cinema's modular upholstered L-sofa: rounded seat / back / arm blocks on
 * a recessed dark plinth, with throw pillows. Each section is built from
 * furniture.config `cinemaLounge.sections` and gets one solid collider.
 */
export function ModularSofa() {
  const cfg = FURNITURE.cinemaLounge;

  const mats = useMemo(
    () => ({
      fabric: new THREE.MeshPhysicalMaterial({
        color: cfg.fabric.color,
        roughness: cfg.fabric.roughness,
        sheen: cfg.fabric.sheen,
        sheenRoughness: cfg.fabric.sheenRoughness,
        sheenColor: new THREE.Color(cfg.fabric.sheenColor),
      }),
      plinth: new THREE.MeshStandardMaterial({ color: cfg.plinth.color, roughness: 0.6, metalness: 0.2 }),
      pillows: cfg.pillowColors.map(
        (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.9, sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ffffff') }),
      ),
    }),
    [cfg],
  );

  const sections = useMemo(
    () =>
      cfg.sections.map((section) => {
        const parts = buildSofaParts(section, cfg).map((p) => ({
          ...p,
          geometry: new RoundedBoxGeometry(p.size[0], p.size[1], p.size[2], PART_SEGMENTS, Math.min(p.radius, ...p.size.map((v) => v / 2 - 0.001))),
        }));
        return { section, parts };
      }),
    [cfg],
  );

  useEffect(
    () => () => {
      sections.forEach((s) => s.parts.forEach((p) => p.geometry.dispose()));
      Object.values(mats).flat().forEach((m) => m.dispose());
    },
    [sections, mats],
  );

  return (
    <group>
      {sections.map(({ section, parts }) => (
        <group key={section.key} position={[section.center[0], 0, section.center[1]]} rotation={[0, section.rotY, 0]}>
          {parts.map((p) => (
            <mesh
              key={p.key}
              geometry={p.geometry}
              material={p.kind === 'plinth' ? mats.plinth : p.kind === 'pillow' ? mats.pillows[p.tone % mats.pillows.length] : mats.fabric}
              position={p.pos}
              rotation={p.rot ?? [0, 0, 0]}
              castShadow={p.kind !== 'plinth'}
              receiveShadow
            />
          ))}
          <RigidBody type="fixed" colliders={false}>
            <CuboidCollider args={[section.length / 2, cfg.backHeight / 2, cfg.depth / 2]} position={[0, cfg.backHeight / 2, 0]} />
          </RigidBody>
        </group>
      ))}
    </group>
  );
}
