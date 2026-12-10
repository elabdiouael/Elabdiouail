import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';

const ZONES = Object.entries(MUSEUM.zones);

/** Zone key containing (x, z), or null outside the building (courtyard). */
export function zoneAt(x, z) {
  const hit = ZONES.find(([, r]) => x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1]);
  return hit ? hit[0] : null;
}

/**
 * Doorway portals: a box spanning each glass door opening plus the two zones it
 * joins (found by stepping half a meter to either side of the wall).
 */
export function buildPortals() {
  const { culling } = MUSEUM;
  const top = MUSEUM.door.height + MUSEUM.door.frame;
  return MUSEUM.doors.map((d) => {
    const wall = MUSEUM.walls.find((w) => w.id === d.wall);
    const half = d.width / 2;
    const depth = culling.portalDepth;
    const alongZ = wall.axis === 'z';
    const min = alongZ ? [wall.at - depth, 0, d.center - half] : [d.center - half, 0, wall.at - depth];
    const max = alongZ ? [wall.at + depth, top, d.center + half] : [d.center + half, top, wall.at + depth];
    const probe = (s) => (alongZ ? zoneAt(wall.at + s * 0.5, d.center) : zoneAt(d.center, wall.at + s * 0.5));
    return { box: new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max)), zones: [probe(-1), probe(1)] };
  });
}

/**
 * Zones the camera can see: its own, plus every zone reached through a chain of
 * portals that all intersect the view frustum (conservative: never hides a
 * visible room, may keep one that is actually occluded).
 */
export function visibleZones(camZone, frustum, portals) {
  const seen = new Set([camZone]);
  const queue = [camZone];
  while (queue.length) {
    const z = queue.shift();
    portals.forEach((p) => {
      if (!p.zones.includes(z) || !frustum.intersectsBox(p.box)) return;
      const next = p.zones[0] === z ? p.zones[1] : p.zones[0];
      if (next && !seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    });
  }
  return seen;
}
