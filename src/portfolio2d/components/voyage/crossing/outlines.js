/** Outlines of the frames, as points from -1 to 1, counter-clockwise. */
const arc = (cx, cy, rx, ry, from, to, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
  const a = from + ((to - from) * i) / n;
  return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
});
const polygon = (n, turn) => Array.from({ length: n }, (_, i) => [Math.cos(turn + (i * 2 * Math.PI) / n), Math.sin(turn + (i * 2 * Math.PI) / n)]);
const WAIST = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);

const OUTLINES = {
  /** Horseshoe arch: the curve closes in below its middle, then the jambs go straight down. */
  arch: [[-0.72, -1], [0.72, -1], [0.72, -0.12], ...arc(0, 0.22, 0.86, 0.78, -0.45, Math.PI + 0.45, 30), [-0.72, -0.12]],
  square: [[-0.92, -0.92], [0.92, -0.92], [0.92, 0.92], [-0.92, 0.92]],
  drop: [...arc(0, -0.25, 0.8, 0.75, -Math.PI - 0.35, 0.35, 30), [0.4, 0.5], [0, 1.05], [-0.4, 0.5]],
  eye: [...arc(0, -0.62, 1.18, 1.36, 0.5, Math.PI - 0.5, 20), ...arc(0, 0.68, 1.18, 1.36, Math.PI + 0.5, 2 * Math.PI - 0.5, 20)],
  star: Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? WAIST : 1; const a = (i * Math.PI) / 8; return [r * Math.cos(a), r * Math.sin(a)]; }),
  hexagon: polygon(6, 0),
  /** Pointed arch, like the opening of a lantern. */
  lantern: [[-0.62, -1], [0.62, -1], [0.82, -0.35], [0.8, 0.15], [0.55, 0.52], [0.2, 0.74], [0, 1.08], [-0.2, 0.74], [-0.55, 0.52], [-0.8, 0.15], [-0.82, -0.35]],
  circle: arc(0, 0, 0.98, 0.98, 0, 2 * Math.PI, 40).slice(0, -1),
};

export const outline = (shape) => OUTLINES[shape];

/** `count` points at equal distances along a closed outline once stretched to `size`: [x, y, angle of the edge]. */
export function walkOutline(points, count, [sx, sy]) {
  const edges = points.map((p, i) => {
    const q = points[(i + 1) % points.length];
    return { p, d: [q[0] - p[0], q[1] - p[1]], length: Math.hypot((q[0] - p[0]) * sx, (q[1] - p[1]) * sy) };
  });
  const total = edges.reduce((sum, e) => sum + e.length, 0);
  let edge = 0;
  let start = 0;
  return Array.from({ length: count }, (_, i) => {
    const at = (i / count) * total;
    while (at > start + edges[edge].length && edge < edges.length - 1) start += edges[edge++].length;
    const { p, d, length } = edges[edge];
    const t = length ? (at - start) / length : 0;
    return [p[0] + d[0] * t, p[1] + d[1] * t, Math.atan2(d[1] * sy, d[0] * sx)];
  });
}
