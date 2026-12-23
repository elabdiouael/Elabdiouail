import { MUSEUM } from '@/config/museum.config';
import { addBox, QuadBuilder } from './QuadBuilder';

export const FLOOR_SLAB_DEPTH = 0.3;

/** Outer edges reach under the perimeter walls; inner edges meet on wall center lines. */
function floorRect(zone) {
  const { bounds: b, wallThickness: T } = MUSEUM;
  const half = T / 2;
  const grow = (v, lo, hi) => (v === lo ? v - half : v === hi ? v + half : v);
  return {
    x: zone.x.map((v) => grow(v, b.minX, b.maxX)),
    z: zone.z.map((v) => grow(v, b.minZ, b.maxZ)),
  };
}

/**
 * Floor sections of the one level slab at y = 0 (world-space UVs in meters), split
 * under the walls: [{ key, finish, zone, geometry }]. Dry rooms get their own section so
 * each can reflect its own room probe; both cinema rooms share one carpet.
 */
export function buildFloors() {
  const sections = new Map();
  Object.entries(MUSEUM.zones).forEach(([zone, def]) => {
    const key = MUSEUM.cinemaZones.includes(zone) ? 'cinema' : zone;
    if (!sections.has(key)) sections.set(key, { key, finish: def.floor, zone, builder: new QuadBuilder() });
    const r = floorRect(def);
    addBox([r.x[0], -FLOOR_SLAB_DEPTH, r.z[0]], [r.x[1], 0, r.z[1]], (f) => (f === 'py' ? sections.get(key).builder : null));
  });
  return [...sections.values()].map(({ builder, ...s }) => ({ ...s, geometry: builder.build() }));
}
