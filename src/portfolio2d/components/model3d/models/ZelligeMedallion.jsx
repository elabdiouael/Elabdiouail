'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { buildTileGeometries } from '@/portfolio2d/components/background/InteractiveBackground/tileGeometry';
import { damp, useLabMaterial } from '@/portfolio2d/components/model3d/useLabMaterial';

const { explodeDamp, modelColors: C } = PORTFOLIO2D_CONFIG.lab;

/** Rings of the medallion: tile type, count, radius, tile scale, which material. */
const RINGS = [
  { tile: 'star', count: 1, radius: 0, scale: 4.2, mat: 'glaze' },
  { tile: 'star', count: 8, radius: 1.05, scale: 1.7, mat: 'stone' },
  { tile: 'square', count: 16, radius: 1.6, scale: 1.2, mat: 'glaze' },
  { tile: 'star', count: 24, radius: 2.1, scale: 0.95, mat: 'accent' },
];

/**
 * A glazed zellige medallion built from beveled khatam stars and chips.
 * Explode lifts each ring off the next like a hand-cut mosaic being laid.
 */
export function ZelligeMedallion({ color, finish, wireframe, explode }) {
  const geos = useMemo(() => buildTileGeometries(0.4, 0.12), []);
  useEffect(() => () => { geos.square.dispose(); geos.star.dispose(); }, [geos]);
  const mats = {
    glaze: useLabMaterial({ color, base: C.medallionGlaze, finish, wireframe }),
    stone: useLabMaterial({ color: null, base: C.medallionStone, finish: finish === 'metal' ? 'glaze' : finish, wireframe }),
    accent: useLabMaterial({ color: null, base: C.medallionAccent, finish, wireframe }),
    brass: useLabMaterial({ color: null, base: C.medallionBrass, finish: 'metal', wireframe }),
  };
  const rings = useRef([]);
  const root = useRef(null);

  useFrame((state, delta) => {
    rings.current.forEach((g, i) => {
      if (!g) return;
      g.position.z = damp(g.position.z, i * explode * 0.55, explodeDamp, delta);
      g.rotation.z += delta * 0.05 * (i % 2 ? -1 : 1) * (0.3 + explode);
    });
    if (root.current) root.current.position.y = 1.4 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
  });

  return (
    <group ref={root} position={[0, 1.4, 0]} rotation={[-0.35, 0, 0]}>
      {RINGS.map((ring, r) => (
        <group key={r} ref={(el) => (rings.current[r] = el)}>
          {Array.from({ length: ring.count }, (_, i) => {
            const a = (i / ring.count) * Math.PI * 2;
            return (
              <mesh key={i} geometry={geos[ring.tile]} material={mats[ring.mat]} position={[Math.cos(a) * ring.radius, Math.sin(a) * ring.radius, 0]} rotation={[0, 0, a]} scale={ring.scale} castShadow />
            );
          })}
        </group>
      ))}
      <mesh material={mats.brass} rotation={[0, 0, 0]}>
        <torusGeometry args={[2.45, 0.035, 12, 128]} />
      </mesh>
    </group>
  );
}
