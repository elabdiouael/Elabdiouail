'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useMoodStore } from '@/store/useMoodStore';
import { getScrollVelocity } from '@/portfolio2d/motion/scrollBus';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { buildTileGeometries } from '@/portfolio2d/components/background/InteractiveBackground/tileGeometry';
import { createSwarmWork } from '@/portfolio2d/components/background/InteractiveBackground/swarmWork';
import { stepSwarm } from '@/portfolio2d/components/background/InteractiveBackground/stepSwarm';

const { stage } = PORTFOLIO2D_CONFIG;

/**
 * Hundreds of glazed zellige tiles (two instanced meshes: squares and khatam
 * stars) that morph between formations as you scroll, part around the
 * cursor, spin with scroll velocity and re-glaze with the active mood.
 */
export function ZelligeSwarm({ count }) {
  const squares = useRef(null);
  const stars = useRef(null);
  const work = useRef(null);
  const mood = useMoodStore((s) => s.mood);
  const narrow = useThree((s) => s.size.width < 760);
  const geo = useMemo(() => buildTileGeometries(stage.tiles.size, stage.tiles.depth), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.1 }), []);
  const split = useMemo(() => createSwarmWork(count, stage, stage.tiles.starShare), [count]);

  useEffect(() => {
    work.current = split;
    const white = new THREE.Color(1, 1, 1);
    for (let i = 0; i < split.squares; i += 1) squares.current.setColorAt(i, white);
    for (let i = 0; i < split.stars; i += 1) stars.current.setColorAt(i, white);
    return () => {
      work.current = null;
    };
  }, [split]);

  useEffect(() => {
    if (work.current) work.current.base = work.current.paletteFor(stage.palettes[mood]);
  }, [mood, split]);

  useEffect(() => () => {
    geo.square.dispose();
    geo.star.dispose();
    mat.dispose();
  }, [geo, mat]);

  useFrame((state, delta) => {
    const w = work.current;
    if (!w || !w.base) return;
    stepSwarm(w, {
      meshes: [squares.current, stars.current],
      dt: Math.min(delta, 0.05),
      time: state.clock.elapsedTime,
      viewport: state.viewport,
      narrow,
      velocity: getScrollVelocity(),
    });
    stageState.ready = true;
  });

  return (
    <group>
      <instancedMesh ref={squares} args={[geo.square, mat, split.squares]} frustumCulled={false} />
      <instancedMesh ref={stars} args={[geo.star, mat, split.stars]} frustumCulled={false} />
    </group>
  );
}
