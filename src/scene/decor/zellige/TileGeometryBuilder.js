import * as THREE from 'three';

const area = (pts) => pts.reduce((sum, [x, z], i) => {
  const [nx, nz] = pts[(i + 1) % pts.length];
  return sum + x * nz - nx * z;
}, 0) / 2;

/** Cuts an outline to a circle of `radius` around the origin (edge tiles of a medallion). */
export function clipToCircle(points, radius, sides) {
  if (points.every(([x, z]) => Math.hypot(x, z) <= radius)) return points;
  let out = points;
  for (let i = 0; i < sides && out.length; i += 1) {
    const a = (i / sides) * Math.PI * 2;
    const depth = ([x, z]) => radius - (x * Math.cos(a) + z * Math.sin(a));
    out = out.flatMap((p, k) => {
      const q = out[(k + 1) % out.length];
      const dp = depth(p);
      const dq = depth(q);
      const cut = dp >= 0 !== dq >= 0 ? [[p[0] + ((q[0] - p[0]) * dp) / (dp - dq), p[1] + ((q[1] - p[1]) * dp) / (dp - dq)]] : [];
      return dp >= 0 ? [p, ...cut] : cut;
    });
  }
  return out;
}

/**
 * Collects flat tiles (outlines on the floor, extruded up) into one geometry. Each vertex
 * knows the middle of its tile (`aCenter`), so a shader can move every tile as one stiff
 * piece, and `aStar` = [journey star index, -1 = other tile, -2 = fixed part; metal 0..1].
 */
export class TileGeometryBuilder {
  constructor() {
    Object.assign(this, { position: [], normal: [], color: [], center: [], star: [], index: [] });
  }

  vertex(x, y, z, n, t) {
    this.position.push(x + t.at[0], y, z + t.at[1]);
    this.normal.push(...n);
    this.color.push(t.color.r, t.color.g, t.color.b);
    this.center.push(...t.at);
    this.star.push(t.star ?? -1, t.metal ?? 0);
    return this.position.length / 3 - 1;
  }

  /**
   * `points` = outline [x, z] around `at` (world x, z). `holes` optional. With `foot`,
   * side walls go down to that height; without, only the top is drawn.
   */
  add(points, { y1, foot, holes = [], ...tile }) {
    const outline = area(points) < 0 ? [...points].reverse() : points;
    if (outline.length < 3 || area(outline) < 1e-6) return;
    const flat = [...outline, ...holes.flat()];
    const base = this.position.length / 3;
    flat.forEach(([x, z]) => this.vertex(x, y1, z, [0, 1, 0], tile));
    const toVec = (ring) => ring.map(([x, z]) => new THREE.Vector2(x, z));
    THREE.ShapeUtils.triangulateShape(toVec(outline), holes.map(toVec)).forEach(([a, b, c]) => {
      const [p, q, r] = [flat[a], flat[b], flat[c]];
      const ccw = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]) > 0;
      this.index.push(base + a, base + (ccw ? c : b), base + (ccw ? b : c));
    });
    if (foot === undefined) return;
    outline.forEach((p, i) => {
      const q = outline[(i + 1) % outline.length];
      const length = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const n = [(q[1] - p[1]) / length, 0, -(q[0] - p[0]) / length];
      const [a, b, c, d] = [[p, foot], [q, foot], [q, y1], [p, y1]].map(([v, y]) => this.vertex(v[0], y, v[1], n, tile));
      this.index.push(a, d, c, a, c, b);
    });
  }

  build() {
    const geometry = new THREE.BufferGeometry();
    const set = (name, array, size) => geometry.setAttribute(name, new THREE.Float32BufferAttribute(array, size));
    set('position', this.position, 3);
    set('normal', this.normal, 3);
    set('color', this.color, 3);
    set('aCenter', this.center, 2);
    set('aStar', this.star, 2);
    geometry.setIndex(this.index);
    geometry.computeBoundingSphere();
    return geometry;
  }
}
