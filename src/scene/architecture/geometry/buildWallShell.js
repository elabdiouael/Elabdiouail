import { MUSEUM } from '@/config/museum.config';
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

/**
 * Merges every wall run of the museum into one static geometry per finish
 * (plaster, concrete, charcoal) + the shadow-gap reveal, plus physics colliders.
 * Faces toward +axis get `finish.pos`, faces toward -axis `finish.neg`.
 */
export function buildWallShell() {
  const { wallThickness: T, reveal } = MUSEUM;
  const half = T / 2;
  const builders = { plaster: new QuadBuilder(), concrete: new QuadBuilder(), charcoal: new QuadBuilder() };
  const revealBuilder = new QuadBuilder();
  const colliders = [];

  MUSEUM.walls.forEach((wall) => {
    const pos = builders[finishOf(wall, 'pos')];
    const neg = builders[finishOf(wall, 'neg')];
    const isZ = wall.axis === 'z';
    const pick = (face) => {
      if (isZ) return face === 'nx' ? neg : pos;
      return face === 'nz' ? neg : pos;
    };

    wallPieces(wall, reveal.height).forEach((p, i, arr) => {
      // Extend the first/last piece by half a thickness so corners close.
      const a = p.from - (i === 0 ? half : 0);
      const b = p.to + (i === arr.length - 1 ? half : 0);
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

  const finishes = Object.fromEntries(Object.entries(builders).map(([k, b]) => [k, b.build()]));
  return { finishes, reveal: revealBuilder.build(), colliders };
}
