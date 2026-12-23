'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { MUSEUM } from '@/config/museum.config';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { mergeCurtains } from './geometry/buildCurtain';
import { HALL } from './geometry/buildHallShell';
import { attachFilmSpill } from './filmSpillChunk';
import { useMaterialPatch } from './useMaterialPatch';

/** Placements of every pleated panel: beside the screen, and drawn open around the light trap. */
function curtainPanels() {
  const { curtains: c, drape: d } = CINEMA;
  const passage = MUSEUM.passages.find((p) => p.wall === 'cinemaDivide');
  const wall = MUSEUM.walls.find((w) => w.id === passage.wall);
  const face = MUSEUM.wallThickness / 2 + d.standoff;
  const main = [HALL.x[0] + c.width / 2 + c.inset, HALL.x[1] - c.width / 2 - c.inset].map((x) => ({
    shape: { ...c, height: c.y[1] - c.y[0] }, pos: [x, c.y[0], HALL.z[0] + c.amplitude + c.inset * 2],
  }));
  const trap = [-1, 1].flatMap((side) =>
    [-1, 1].map((edge) => ({
      shape: { ...d, height: passage.top + 0.12 }, pos: [passage.center + edge * (passage.width / 2 + d.width / 2 - 0.06), 0.02, wall.at + side * face],
    })),
  );
  return [...main, ...trap];
}

/** Deep-emerald velvet curtains of the hall and its entrance, in one draw call. */
export function CinemaCurtains() {
  const geometry = useMemo(() => mergeCurtains(curtainPanels()), []);
  const ref = useMaterialPatch(attachFilmSpill);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} raycast={() => null}>
      <SurfaceMaterial finish="velvet" color={CINEMA.colors.curtain} side={THREE.DoubleSide} materialRef={ref} />
    </mesh>
  );
}
