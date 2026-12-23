import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';

const ZONES = Object.entries(MUSEUM.zones);

/** Zone key containing (x, z), or null outside the building (courtyard). */
export function zoneAt(x, z) {
  const hit = ZONES.find(([, r]) => x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1]);
  return hit ? hit[0] : null;
}

/**
 * Doorway portals: the door opening (wall axis, plane `at`, `along` range, height)
 * as a box for frustum tests, sample points across it for line-of-sight tests,
 * and the two zones it joins (found by stepping half a meter to either side).
 */
export function buildPortals() {
  const { culling } = MUSEUM;
  return [...MUSEUM.doors, ...MUSEUM.passages].map((d) => {
    const top = d.top ?? MUSEUM.door.height + MUSEUM.door.frame;
    const wall = MUSEUM.walls.find((w) => w.id === d.wall);
    const half = d.width / 2;
    const depth = culling.portalDepth;
    const alongZ = wall.axis === 'z';
    const min = alongZ ? [wall.at - depth, 0, d.center - half] : [d.center - half, 0, wall.at - depth];
    const max = alongZ ? [wall.at + depth, top, d.center + half] : [d.center + half, top, wall.at + depth];
    const probe = (s) => (alongZ ? zoneAt(wall.at + s * 0.5, d.center) : zoneAt(d.center, wall.at + s * 0.5));
    const samples = [];
    const [na, ny] = culling.samples;
    for (let i = 0; i < na; i += 1) {
      for (let j = 0; j < ny; j += 1) {
        const a = d.center - half + (d.width * (i + 0.5)) / na;
        const y = (top * (j + 0.5)) / ny;
        samples.push(alongZ ? new THREE.Vector3(wall.at, y, a) : new THREE.Vector3(a, y, wall.at));
      }
    }
    return {
      box: new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max)),
      zones: [probe(-1), probe(1)],
      alongZ, at: wall.at, range: [d.center - half, d.center + half], top, samples,
    };
  });
}

/** Does the segment from `from` to `to` pass through the portal's opening? */
function passes(portal, from, to) {
  const f = portal.alongZ ? from.x : from.z;
  const t = portal.alongZ ? to.x : to.z;
  if ((f - portal.at) * (t - portal.at) > 0) return true; // both on one side: no crossing needed
  const k = (portal.at - f) / (t - f || 1e-6);
  const along = portal.alongZ ? from.z + (to.z - from.z) * k : from.x + (to.x - from.x) * k;
  const y = from.y + (to.y - from.y) * k;
  return along >= portal.range[0] && along <= portal.range[1] && y >= 0 && y <= portal.top;
}

/** Can the camera see any sample of `portal` through every portal of `chain`? */
const seenThrough = (camPos, portal, chain) =>
  chain.length === 0 || portal.samples.some((p) => chain.every((c) => passes(c, camPos, p)));

/**
 * Zones the camera can see: its own, plus every zone reached through a chain of
 * doorways that are in the view frustum and in line of sight through the
 * doorways before them in the chain.
 */
export function visibleZones(camZone, camPos, frustum, portals) {
  const seen = new Set([camZone]);
  const queue = [{ zone: camZone, chain: [] }];
  while (queue.length) {
    const { zone, chain } = queue.shift();
    portals.forEach((p) => {
      if (chain.includes(p) || !p.zones.includes(zone) || !frustum.intersectsBox(p.box)) return;
      if (!seenThrough(camPos, p, chain)) return;
      const next = p.zones[0] === zone ? p.zones[1] : p.zones[0];
      if (next && !seen.has(next)) {
        seen.add(next);
        queue.push({ zone: next, chain: [...chain, p] });
      }
    });
  }
  return seen;
}
