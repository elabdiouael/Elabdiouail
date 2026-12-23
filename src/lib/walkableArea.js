import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { tierBoxes } from '@/scene/cinema/geometry/buildHallShell';

const ZONES = Object.values(MUSEUM.zones);
const PLATFORMS = tierBoxes();

/** Height of the walkable surface at (x, z): the cinema's platforms, else the museum floor (0). */
export function floorHeightAt(x, z) {
  return PLATFORMS.reduce((y, [min, max]) => (x >= min[0] && x <= max[0] && z >= min[2] && z <= max[2] ? Math.max(y, max[1]) : y), 0);
}

/**
 * Snaps an XZ point into the nearest walkable museum zone (inset by the player
 * capsule + wall half-thickness), used when handing control back after a tour
 * or inspect glide so the physics body never spawns inside a wall.
 */
export function clampWalkableXZ(x, z) {
  const margin = PLAYER_CONFIG.capsuleRadius + MUSEUM.wallThickness / 2 + 0.15;
  let best = [x, z];
  let bestDist = Infinity;
  ZONES.forEach((zone) => {
    const cx = THREE.MathUtils.clamp(x, zone.x[0] + margin, zone.x[1] - margin);
    const cz = THREE.MathUtils.clamp(z, zone.z[0] + margin, zone.z[1] - margin);
    const d = (cx - x) ** 2 + (cz - z) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = [cx, cz];
    }
  });
  return best;
}
