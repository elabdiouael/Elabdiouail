import { CINEMA } from '@/config/cinema.config';
import { HALL } from './buildHallShell';

/**
 * Concealed LED strips of the auditorium. One list drives both the emissive
 * instanced strips and the Cycles area lights, so what glows is what lights:
 * [{ key, center, length, axis: 'x' | 'y' | 'z', normal, bake }].
 */
export function buildLedLayout() {
  const { panels: p, raft, tiers, stage, leds } = CINEMA;
  const out = [];
  const [y0, y1] = p.y;

  // Behind the proud edge of every acoustic panel, grazing the next one.
  [-1, 1].forEach((side) => {
    const wall = side < 0 ? HALL.x[0] : HALL.x[1];
    for (let i = 0; i < p.count; i += 1) {
      const z = p.from + i * p.pitch + p.width + 0.03;
      out.push({ key: `panel${side}-${i}`, center: [wall - side * 0.045, (y0 + y1) / 2, z], length: y1 - y0 - 0.2, axis: 'y', normal: [-side * 0.45, 0, 0.9], bake: leds.bake.panel });
    }
  });

  // Perimeter cove on top of the ceiling raft, washing the slab above it.
  const ry = raft.y + raft.thickness + 0.02;
  const cx = (raft.x[0] + raft.x[1]) / 2;
  const cz = (raft.z[0] + raft.z[1]) / 2;
  const inset = 0.12;
  [raft.x[0] + inset, raft.x[1] - inset].forEach((x) => out.push({ key: `raftx${x}`, center: [x, ry, cz], length: raft.z[1] - raft.z[0] - inset * 2, axis: 'z', normal: [0, 1, 0], bake: leds.bake.raft }));
  [raft.z[0] + inset, raft.z[1] - inset].forEach((z) => out.push({ key: `raftz${z}`, center: [cx, ry, z], length: raft.x[1] - raft.x[0] - inset * 2, axis: 'x', normal: [0, 1, 0], bake: leds.bake.raft }));

  // Aisle safety lights under the nosing of every platform.
  tiers.rows.forEach((r, i) => {
    const y = r.h - 0.03;
    [-1, 1].forEach((s) => {
      const x = s < 0 ? tiers.x[0] - 0.008 : tiers.x[1] + 0.008;
      const covered = i === tiers.rows.length - 1 ? tiers.step.z : null;
      const z = covered ? [r.z[0], covered[0]] : r.z;
      out.push({ key: `tier${i}${s}`, center: [x, y, (z[0] + z[1]) / 2], length: z[1] - z[0] - 0.02, axis: 'z', normal: [s, -0.6, 0], bake: leds.bake.tier });
    });
    out.push({ key: `riser${i}`, center: [(tiers.x[0] + tiers.x[1]) / 2, y, r.z[0] - 0.008], length: tiers.x[1] - tiers.x[0] - 0.02, axis: 'x', normal: [0, -0.6, -1], bake: leds.bake.tier });
  });

  // Stage front, washing the carpet before the screen.
  out.push({ key: 'stage', center: [(stage.x[0] + stage.x[1]) / 2, stage.height - 0.03, HALL.z[0] + stage.depth + 0.008], length: stage.x[1] - stage.x[0] - 0.04, axis: 'x', normal: [0, -0.7, 1], bake: leds.bake.stage });
  return out;
}
