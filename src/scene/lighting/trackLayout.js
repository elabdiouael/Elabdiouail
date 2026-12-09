import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { MUSEUM } from '@/config/museum.config';
import { CV_HEADER_EXHIBIT, PROJECTS, SKILLS_EXHIBIT } from '@/data/exhibitRegistry';
import { facingNormal } from '@/data/placements';

/** Ceiling height of the zone containing (x, z). */
function ceilingAt(x, z) {
  const zone = Object.values(MUSEUM.zones).find((r) => x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1]);
  return zone ? zone.h : MUSEUM.wingHeight;
}

/**
 * One track fixture + warm spotlight per lit exhibit: hung `standoff` meters in
 * front of the exhibit, `dropFromCeiling` below the ceiling, aimed at its center.
 */
export function buildTrackFixtures() {
  const { standoff, dropFromCeiling } = LIGHTING_CONFIG.track;
  // The reception plinth sits under the open skylight: lit by the sun + its own under-glow.
  const lit = [...PROJECTS, CV_HEADER_EXHIBIT, SKILLS_EXHIBIT];
  return lit.map((e) => {
    const [nx, , nz] = facingNormal(e.rotation);
    const x = e.position[0] + nx * standoff;
    const z = e.position[2] + nz * standoff;
    const ceiling = ceilingAt(x, z);
    return {
      key: e.id,
      position: [x, ceiling - dropFromCeiling, z],
      ceiling,
      target: e.position,
    };
  });
}
