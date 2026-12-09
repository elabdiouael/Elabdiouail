import { MUSEUM } from '@/config/museum.config';

const HALF_T = MUSEUM.wallThickness / 2;

/**
 * Mounts an exhibit on a wall run from museum.config.js.
 * `along` = coordinate along the run, `side` = +1 / -1 (face looking toward
 * +axis / -axis), `y` = height of the exhibit's center, `offset` = standoff from
 * the finished wall face. Returns { position, rotation } where the exhibit's
 * local +Z points into the room.
 */
export function wallMount(wallId, along, side, y, offset = 0) {
  const wall = MUSEUM.walls.find((w) => w.id === wallId);
  if (!wall) throw new Error(`Unknown wall "${wallId}"`);
  const face = wall.at + side * (HALF_T + offset);
  if (wall.axis === 'z') {
    return { position: [face, y, along], rotation: [0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0] };
  }
  return { position: [along, y, face], rotation: [0, side > 0 ? 0 : Math.PI, 0] };
}

/** Unit vector the exhibit faces (its local +Z in world space). */
export function facingNormal(rotation) {
  const ry = rotation[1];
  return [Math.sin(ry), 0, Math.cos(ry)];
}
