import { MUSEUM } from '@/config/museum.config';
import { ROBOT } from '@/config/robot.config';
import { openFloor } from './robotNav';

const { cell, clearance } = ROBOT.guide;
const bounds = Object.values(MUSEUM.zones).reduce((b, z) => [Math.min(b[0], z.x[0]), Math.max(b[1], z.x[1]), Math.min(b[2], z.z[0]), Math.max(b[3], z.z[1])], [Infinity, -Infinity, Infinity, -Infinity]);
const cols = Math.round((bounds[1] - bounds[0]) / cell) + 1;
const rows = Math.round((bounds[3] - bounds[2]) / cell) + 1;
const NEIGHBOURS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

const isOpen = openFloor(clearance);
/** Open cells of the museum, worked out with the first walk. */
let grid = null;

const at = (index) => ({ x: bounds[0] + (index % cols) * cell, z: bounds[2] + Math.floor(index / cols) * cell });

function openCells() {
  grid ??= Uint8Array.from({ length: cols * rows }, (_, i) => Number(isOpen(at(i).x, at(i).z)));
  return grid;
}

/** The open cell nearest to a point (the visitor may lean on a wall, an exhibit stands against one). */
function nearestCell({ x, z }) {
  let best = -1;
  let shortest = Infinity;
  openCells().forEach((free, i) => {
    if (!free) return;
    const p = at(i);
    const d = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d < shortest) [best, shortest] = [i, d];
  });
  return best;
}

/** The point itself where one can stand there, else the open floor next to it (a viewpoint may fall on a bench). */
export const openSpot = ({ x, z }) => (isOpen(x, z) ? { x, z } : at(nearestCell({ x, z })));

/** Shortest way over the grid (A*), as cell indices from `from` to `to`, or null. */
function search(from, to) {
  const cells = openCells();
  const cost = new Float32Array(cells.length).fill(Infinity);
  const previous = new Int32Array(cells.length).fill(-1);
  const goal = at(to);
  const queue = [[0, from]];
  cost[from] = 0;
  while (queue.length) {
    let first = 0;
    for (let i = 1; i < queue.length; i += 1) if (queue[i][0] < queue[first][0]) first = i;
    const [[, here]] = queue.splice(first, 1);
    if (here === to) break;
    const col = here % cols;
    const row = Math.floor(here / cols);
    NEIGHBOURS.forEach(([dc, dr]) => {
      const c = col + dc;
      const r = row + dr;
      if (c < 0 || r < 0 || c >= cols || r >= rows) return;
      const next = r * cols + c;
      // No squeezing diagonally past a corner.
      if (!cells[next] || !cells[row * cols + c] || !cells[r * cols + col]) return;
      const total = cost[here] + Math.hypot(dc, dr) * cell;
      if (total >= cost[next] - 1e-5) return;
      cost[next] = total;
      previous[next] = here;
      const p = at(next);
      queue.push([total + Math.hypot(p.x - goal.x, p.z - goal.z), next]);
    });
  }
  if (from !== to && previous[to] < 0) return null;
  const cellsOnWay = [to];
  while (cellsOnWay[0] !== from) cellsOnWay.unshift(previous[cellsOnWay[0]]);
  return cellsOnWay;
}

function clearWalk(a, b) {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / (cell / 2));
  for (let i = 1; i < n; i += 1) if (!isOpen(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n)) return false;
  return true;
}

/** Keeps only the corners. */
function pullStraight(points) {
  const way = [points[0]];
  let i = 0;
  while (i < points.length - 1) {
    let j = points.length - 1;
    while (j > i + 1 && !clearWalk(points[i], points[j])) j -= 1;
    way.push(points[j]);
    i = j;
  }
  return way;
}

/**
 * The walk from one point of the museum to another, around walls and furniture:
 * { points: [{ x, z, s }], length } with `s` = meters from the start, or null.
 */
export function planWalk(from, to) {
  const cellsOnWay = search(nearestCell(from), nearestCell(to));
  if (!cellsOnWay) return null;
  const corners = pullStraight(cellsOnWay.map(at));
  const points = [{ x: from.x, z: from.z }, ...corners];
  let s = 0;
  const measured = points.map((p, i) => {
    if (i) s += Math.hypot(p.x - points[i - 1].x, p.z - points[i - 1].z);
    return { ...p, s };
  });
  return { points: measured, length: s };
}

/** The point `s` meters down the walk. */
export function pointAt({ points, length }, s) {
  const d = Math.min(length, Math.max(0, s));
  const i = Math.max(1, points.findIndex((p) => p.s >= d));
  const a = points[i - 1];
  const b = points[i] ?? a;
  const t = b.s > a.s ? (d - a.s) / (b.s - a.s) : 0;
  return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
}

/** Where on the walk someone standing at (x, z) is: { s, off } = meters down it, meters beside it. */
export function progressOn({ points }, { x, z }) {
  let best = { s: 0, off: Infinity };
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const span = b.s - a.s;
    const t = span > 1e-5 ? Math.min(1, Math.max(0, ((x - a.x) * (b.x - a.x) + (z - a.z) * (b.z - a.z)) / (span * span))) : 0;
    const off = Math.hypot(x - (a.x + (b.x - a.x) * t), z - (a.z + (b.z - a.z) * t));
    if (off <= best.off) best = { s: a.s + span * t, off };
  }
  return best;
}
