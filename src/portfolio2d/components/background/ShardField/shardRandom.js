/** Deterministic 0–1 hash (same shards land in the same place every visit). */
export function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Writes one shard: position + part id, direction + palette index. */
export function put(out, i, x, y, z, part, dx, dy, dz, color) {
  const l = Math.hypot(dx, dy, dz) || 1;
  out.pos.set([x, y, z, part], i * 4);
  out.dir.set([dx / l, dy / l, dz / l, color], i * 4);
}

export const alloc = (n) => ({ pos: new Float32Array(n * 4), dir: new Float32Array(n * 4) });

/** Rotates (x, y, z) so that +Z maps onto the unit normal `nrm` (for tilted rings). */
export function orient(x, y, z, nrm) {
  const [nx, ny, nz] = nrm;
  const ax = -ny;
  const ay = nx;
  const s = Math.hypot(ax, ay);
  if (s < 1e-6) return nz >= 0 ? [x, y, z] : [x, -y, -z];
  const kx = ax / s;
  const ky = ay / s;
  const c = nz;
  const sn = s;
  const dot = kx * x + ky * y;
  const cx = ky * z;
  const cy = -kx * z;
  const cz = kx * y - ky * x;
  return [x * c + cx * sn + kx * dot * (1 - c), y * c + cy * sn + ky * dot * (1 - c), z * c + cz * sn];
}

/** Unit-length copy of a vector given as an array. */
export const unit = ([x, y, z]) => {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
};
