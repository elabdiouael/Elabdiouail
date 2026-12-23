import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { HALL } from './buildHallShell';

const { booth, screen } = CINEMA;
const SHORT = 0.25; // the volume stops just before the screen, so it never z-fights it

/** Light pyramid from the projector lens to the picture. */
export const BEAM = {
  apex: [booth.x, booth.y, HALL.z[1] - booth.beam.near],
  throw: HALL.z[1] - booth.beam.near - (HALL.z[0] + screen.standoff),
  halfW: screen.w / 2,
  halfH: screen.h / 2,
  drop: screen.y - booth.y,
};

/** Closed pyramid mesh around the beam (world space). */
export function beamGeometry() {
  const t = 1 - SHORT / BEAM.throw;
  const [ax, ay, az] = BEAM.apex;
  const z = az - BEAM.throw * t;
  const corner = (sx, sy) => [ax + sx * BEAM.halfW * t, ay + (BEAM.drop + sy * BEAM.halfH) * t, z];
  const v = [BEAM.apex, corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3));
  // Outward-facing sides + far cap (apex is toward +Z, the picture toward -Z).
  geo.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1, 1, 4, 3, 1, 3, 2]);
  geo.computeBoundingSphere();
  return geo;
}
