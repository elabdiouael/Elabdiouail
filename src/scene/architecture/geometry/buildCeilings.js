import { MUSEUM } from '@/config/museum.config';
import { addBox, QuadBuilder } from './QuadBuilder';

/** Rectangles of `rect` minus the axis-aligned `hole` (4 surrounding strips). */
function subtractHole(rect, hole) {
  const { x, z } = rect;
  return [
    { x, z: [z[0], hole.z[0]] },
    { x, z: [hole.z[1], z[1]] },
    { x: [x[0], hole.x[0]], z: hole.z },
    { x: [hole.x[1], x[1]], z: hole.z },
  ].filter((r) => r.x[1] > r.x[0] && r.z[1] > r.z[0]);
}

/**
 * One merged ceiling-slab geometry for every zone. The atrium slab is deeper and
 * pierced by the skylight, so the slab edges form the recessed skylight well.
 */
export function buildCeilings() {
  const { zones, wallThickness: T, ceilingThickness, skylight } = MUSEUM;
  const half = T / 2;
  const builder = new QuadBuilder();

  Object.entries(zones).forEach(([name, zone]) => {
    const grown = { x: [zone.x[0] - half, zone.x[1] + half], z: [zone.z[0] - half, zone.z[1] + half] };
    const thickness = name === 'atrium' ? skylight.wellDepth : ceilingThickness;
    const rects = name === 'atrium' ? subtractHole(grown, skylight) : [grown];
    rects.forEach((r) => addBox([r.x[0], zone.h, r.z[0]], [r.x[1], zone.h + thickness, r.z[1]], () => builder));
  });

  return builder.build();
}
