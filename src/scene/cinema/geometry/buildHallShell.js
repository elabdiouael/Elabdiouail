import { CINEMA } from '@/config/cinema.config';
import { MUSEUM } from '@/config/museum.config';
import { addBox, QuadBuilder } from '@/scene/architecture/geometry/QuadBuilder';

const HALF_T = MUSEUM.wallThickness / 2;
const hall = MUSEUM.zones.auditorium;

/** Finished wall faces of the auditorium. */
export const HALL = {
  x: [hall.x[0] + HALF_T, hall.x[1] - HALF_T],
  z: [hall.z[0] + HALF_T, hall.z[1] - HALF_T],
  h: hall.h,
};

/** Every box of the stepped seating (platforms + side steps): [min, max]. */
export function tierBoxes() {
  const { x, rows, step } = CINEMA.tiers;
  return [
    ...rows.map((r) => [[x[0], 0, r.z[0]], [x[1], r.h, r.z[1]]]),
    [[x[0] - step.width, 0, step.z[0]], [x[0], step.h, step.z[1]]],
    [[x[1], 0, step.z[0]], [x[1] + step.width, step.h, step.z[1]]],
  ];
}

function buildTiers() {
  const b = new QuadBuilder();
  tierBoxes().forEach(([min, max]) => addBox(min, max, (f) => (f === 'ny' ? null : b)));
  return b.build();
}

/**
 * Sawtooth acoustic panels: each leans out of the wall toward the back row, so
 * its face catches the light grazing out of the gap beside it.
 */
function buildPanels() {
  const p = CINEMA.panels;
  const b = new QuadBuilder();
  [-1, 1].forEach((side) => {
    const wall = side < 0 ? HALL.x[0] : HALL.x[1];
    for (let i = 0; i < p.count; i += 1) {
      const z0 = p.from + i * p.pitch;
      const z1 = z0 + p.width;
      const [y0, y1] = p.y;
      const near = wall - side * p.proud[0];
      const far = wall - side * p.proud[1];
      const len = Math.hypot(p.width, p.proud[1] - p.proud[0]);
      const n = [(-side * p.width) / len, 0, -(p.proud[1] - p.proud[0]) / len];
      const face = [[near, y0, z0], [far, y0, z1], [far, y1, z1], [near, y1, z0]];
      const edge = [[far, y0, z1], [wall, y0, z1], [wall, y1, z1], [far, y1, z1]];
      const top = [[near, y1, z0], [far, y1, z1], [wall, y1, z1], [wall, y1, z0]];
      const bottom = [[near, y0, z0], [wall, y0, z0], [wall, y0, z1], [far, y0, z1]];
      const lead = [[wall, y0, z0], [near, y0, z0], [near, y1, z0], [wall, y1, z0]];
      const put = (corners, normal) => b.addQuad(side < 0 ? [...corners].reverse() : corners, normal);
      put(face, n);
      put(edge, [0, 0, 1]);
      put(top, [0, 1, 0]);
      put(bottom, [0, -1, 0]);
      put(lead, [0, 0, -1]);
    }
  });
  return b.build();
}

/** Dark timber stage under the screen. */
function buildTimber() {
  const { stage } = CINEMA;
  const b = new QuadBuilder();
  addBox([stage.x[0], 0, HALL.z[0]], [stage.x[1], stage.height, HALL.z[0] + stage.depth], (f) => (f === 'ny' || f === 'nz' ? null : b));
  return b.build();
}

/** Midnight-blue raft floating under the ceiling: the night sky of the hall. */
function buildRaft() {
  const { raft } = CINEMA;
  const b = new QuadBuilder();
  addBox([raft.x[0], raft.y, raft.z[0]], [raft.x[1], raft.y + raft.thickness, raft.z[1]], () => b);
  return b.build();
}

/** Static, bakeable cinema architecture: { tiers, panels, timber, raft } geometries in world space. */
export function buildHallShell() {
  return { tiers: buildTiers(), panels: buildPanels(), timber: buildTimber(), raft: buildRaft() };
}
