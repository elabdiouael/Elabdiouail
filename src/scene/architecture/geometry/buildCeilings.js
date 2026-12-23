import { MUSEUM } from '@/config/museum.config';
import { addBox, QuadBuilder } from './QuadBuilder';

/** Rectangles of `rect` minus the axis-aligned `hole` (4 surrounding strips). */
export function subtractHole(rect, hole) {
  const { x, z } = rect;
  return [
    { x, z: [z[0], hole.z[0]] },
    { x, z: [hole.z[1], z[1]] },
    { x: [x[0], hole.x[0]], z: hole.z },
    { x: [hole.x[1], x[1]], z: hole.z },
  ].filter((r) => r.x[1] > r.x[0] && r.z[1] > r.z[0]);
}

/**
 * Ceiling slabs merged per finish (`light` / `dark`, see zone.ceiling). A zone with
 * a skylight gets a deeper slab pierced by it, forming the recessed well.
 *
 * Slabs stop on the wall CENTER lines, never on a wall face: a slab edge flush
 * with the face of a taller neighbouring wall z-fights into a bright stray band.
 */
export function buildCeilings() {
  const { zones, ceilingThickness, skylights } = MUSEUM;
  const builders = { light: new QuadBuilder(), dark: new QuadBuilder() };

  Object.entries(zones).forEach(([name, zone]) => {
    const rect = { x: zone.x, z: zone.z };
    const hole = skylights.find((s) => s.zone === name);
    const thickness = hole ? hole.wellDepth : ceilingThickness;
    const rects = hole ? subtractHole(rect, hole) : [rect];
    const builder = builders[zone.ceiling];
    // Down-facing faces only matter; skip tops so nothing pokes through taller walls.
    rects.forEach((r) => addBox([r.x[0], zone.h, r.z[0]], [r.x[1], zone.h + thickness, r.z[1]], (f) => (f === 'py' ? null : builder)));
  });

  return { light: builders.light.build(), dark: builders.dark.build() };
}
