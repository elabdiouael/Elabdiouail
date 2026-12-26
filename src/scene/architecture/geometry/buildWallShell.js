import { MUSEUM } from '@/config/museum.config';
import { addCareerWall } from './buildCareerWall';
import { addBox, QuadBuilder } from './QuadBuilder';

const finishOf = (wall, side) => (typeof wall.finish === 'string' ? wall.finish : wall.finish[side]);

/** Solid spans of a run between its openings: [{from, to, y0, y1, opening?}] */
function wallPieces(wall, revealH) {
  const pieces = [];
  let cursor = wall.from;
  const openings = [...(wall.openings || [])].sort((a, b) => a.from - b.from);
  openings.forEach((o) => {
    if (o.from > cursor) pieces.push({ from: cursor, to: o.from, y0: revealH, y1: wall.h, base: true });
    pieces.push({ from: o.from, to: o.to, y0: o.top, y1: wall.h, base: false, opening: o });
    cursor = o.to;
  });
  if (cursor < wall.to) pieces.push({ from: cursor, to: wall.to, y0: revealH, y1: wall.h, base: true });
  return pieces;
}

const EPS = 1e-6;

/**
 * How far a wall run extends past its end point `end` (`dir` = -1 start, +1 end):
 * - a collinear run continues it → 0 (no overlapping coplanar faces);
 * - it butts into the middle of a perpendicular wall (T-junction) → -half, so it
 *   stops at that wall's face (its end cap was coplanar with the face → z-fighting);
 * - an L-corner or a free end → +half, so the corner closes.
 */
export function endExtension(wall, end, half) {
  const others = MUSEUM.walls.filter((w) => w !== wall);
  const collinear = others.some(
    (w) => w.axis === wall.axis && Math.abs(w.at - wall.at) < EPS && (Math.abs(w.from - end) < EPS || Math.abs(w.to - end) < EPS),
  );
  if (collinear) return 0;
  // Perpendicular runs at `end` (one wall, or two collinear ones meeting there)
  // that pass on BOTH sides of this wall's line make a T-junction.
  const cross = others.filter((w) => w.axis !== wall.axis && Math.abs(w.at - end) < EPS);
  const tee =
    cross.some((w) => w.from < wall.at - EPS && w.to > wall.at - EPS) &&
    cross.some((w) => w.to > wall.at + EPS && w.from < wall.at + EPS);
  return tee ? -half : half;
}

/** Solid cores [cx, cy, cz, w, h, d] of the walls, `inset` behind their faces (light-tight bake occluder). */
export function buildWallCores(inset) {
  const half = MUSEUM.wallThickness / 2;
  return MUSEUM.walls.flatMap((wall) => {
    const pieces = wallPieces(wall, 0);
    return pieces.map((p, i) => {
      const a = p.from - (i === 0 ? endExtension(wall, wall.from, half) : 0) + inset;
      const b = p.to + (i === pieces.length - 1 ? endExtension(wall, wall.to, half) : 0) - inset;
      const y0 = p.y0 + (p.base ? 0 : inset);
      const along = (a + b) / 2;
      const thick = 2 * (half - inset);
      const y = (y0 + p.y1) / 2;
      return wall.axis === 'z' ? [wall.at, y, along, thick, p.y1 - y0, b - a] : [along, y, wall.at, b - a, p.y1 - y0, thick];
    });
  });
}

/**
 * Merges every wall run of the museum into one static geometry per finish
 * (plaster, concrete, earth, charcoal) + the shadow-gap reveal, plus physics colliders.
 * Faces toward +axis get `finish.pos`, faces toward -axis `finish.neg` ('none' = no face).
 */
export function buildWallShell() {
  const { wallThickness: T, reveal } = MUSEUM;
  const half = T / 2;
  const builders = { plaster: new QuadBuilder(), concrete: new QuadBuilder(), earth: new QuadBuilder(), charcoal: new QuadBuilder(), none: null };
  const revealBuilder = new QuadBuilder();
  const colliders = [];

  MUSEUM.walls.forEach((wall) => {
    const pos = builders[finishOf(wall, 'pos')];
    const neg = builders[finishOf(wall, 'neg')];
    const isZ = wall.axis === 'z';
    const pick = (face) => {
      if (face === 'py') return null; // wall tops are never seen
      if (isZ) return face === 'nx' ? neg : pos;
      return face === 'nz' ? neg : pos;
    };

    const startExt = endExtension(wall, wall.from, half);
    const endExt = endExtension(wall, wall.to, half);
    wallPieces(wall, reveal.height).forEach((p, i, arr) => {
      // Corners close, T-junctions stop at the face they meet (see endExtension).
      const a = p.from - (i === 0 ? startExt : 0);
      const b = p.to + (i === arr.length - 1 ? endExt : 0);
      const box = (lo, hi, inset) =>
        isZ
          ? [[wall.at - half + inset, lo, a], [wall.at + half - inset, hi, b]]
          : [[a, lo, wall.at - half + inset], [b, hi, wall.at + half - inset]];

      const [min, max] = box(p.y0, p.y1, 0);
      addBox(min, max, pick);
      if (p.base) {
        const [rMin, rMax] = box(0, reveal.height, reveal.depth);
        addBox(rMin, rMax, (face) => (face === 'py' || face === 'ny' ? null : revealBuilder));
      }

      const solid = p.base || p.opening?.glazed;
      if (solid) {
        const [cMin, cMax] = box(0, Math.min(wall.h, 4), 0);
        colliders.push({
          key: `${wall.id}-${i}`,
          position: [(cMin[0] + cMax[0]) / 2, (cMin[1] + cMax[1]) / 2, (cMin[2] + cMax[2]) / 2],
          halfExtents: [(cMax[0] - cMin[0]) / 2, (cMax[1] - cMin[1]) / 2, (cMax[2] - cMin[2]) / 2],
        });
      }
    });
  });

  colliders.push(addCareerWall(builders, revealBuilder));

  const finishes = Object.fromEntries(Object.entries(builders).filter(([, b]) => b).map(([k, b]) => [k, b.build()]));
  return { finishes, reveal: revealBuilder.build(), colliders };
}
