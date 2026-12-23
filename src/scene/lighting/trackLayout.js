import { FURNITURE } from '@/config/furniture.config';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { MUSEUM } from '@/config/museum.config';
import { CV_HEADER_EXHIBIT, PROJECTS, SKILLS_EXHIBIT, TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { facingNormal } from '@/data/placements';

const zoneAt = (x, z) =>
  Object.values(MUSEUM.zones).find((r) => x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1]) || MUSEUM.zones.wingA;

/** Everything a track head is aimed at: wall exhibits + sculpture plinths. */
function litTargets() {
  const wall = [...PROJECTS.filter((p) => !p.hero), CV_HEADER_EXHIBIT, ...TIMELINE_EXHIBITS, SKILLS_EXHIBIT].map((e) => ({
    key: e.id,
    target: e.position,
    normal: facingNormal(e.rotation),
  }));
  const plinths = FURNITURE.plinths
    .filter((p) => p.object)
    .map((p) => ({ key: p.key, target: [p.pos[0], p.size[1] + 0.25, p.pos[2]], normal: p.lightFrom }));
  return [...wall, ...plinths];
}

/**
 * Continuous ceiling tracks + the heads mounted on them. Every head sits on a
 * rail running parallel to the face it lights (`standoff` meters out), so rails
 * are derived by grouping heads that share a line, spanning their whole room.
 */
export function buildTrackLayout() {
  const { standoff, headDrop, railInset } = LIGHTING_CONFIG.track;
  const rails = new Map();
  const heads = litTargets().map(({ key, target, normal }) => {
    const x = target[0] + normal[0] * standoff;
    const z = target[2] + normal[2] * standoff;
    const zone = zoneAt(x, z);
    // A head lighting a face whose normal runs along X rides a rail running along Z.
    const alongZ = Math.abs(normal[0]) > 0.5;
    const line = alongZ ? x : z;
    const railKey = `${alongZ ? "z" : "x"}:${line.toFixed(2)}:${zone.x}:${zone.z}`;
    if (!rails.has(railKey)) {
      const span = alongZ ? zone.z : zone.x;
      rails.set(railKey, { key: railKey, alongZ, line, from: span[0] + railInset, to: span[1] - railInset, y: zone.h });
    }
    return { key, rail: rails.get(railKey), mount: [x, zone.h, z], position: [x, zone.h - headDrop, z], target };
  });
  return { heads, rails: [...rails.values()] };
}
