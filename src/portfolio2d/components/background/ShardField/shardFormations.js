import { alloc, orient, put, rand, unit } from '@/portfolio2d/components/background/ShardField/shardRandom';

/**
 * Sculptures the shard field can become. Each builder fills, per shard, a
 * position + "part" (0–3, each part can spin on its own axis in the shader)
 * and a direction + palette index (0 red, 1 green, 2 brass, 3 ivory).
 * Coordinates are in world units around the origin (~2.5 radius).
 */

/** Hero: three braided rings (one per discipline) around a glowing core. */
function armillary(n, f) {
  const out = alloc(n);
  const core = Math.floor(n * 0.14);
  const per = Math.floor((n - core) / 3);
  for (let i = 0; i < n; i += 1) {
    if (i >= per * 3) {
      const k = i - per * 3;
      const y = 1 - (k / Math.max(1, core - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = k * 2.39996;
      const R = f.core * (0.85 + rand(i) * 0.3);
      put(out, i, Math.cos(a) * r * R, y * R, Math.sin(a) * r * R, 3, -Math.sin(a), 0.2, Math.cos(a), 3);
      continue;
    }
    const ring = Math.floor(i / per);
    const k = i % per;
    const a = (k / per) * Math.PI * 2;
    const strand = k % 2;
    const R = f.radius * (1 - ring * 0.07);
    const braid = Math.sin(a * 16 + strand * Math.PI) * 0.09;
    const jitter = (rand(i + 3) - 0.5) * 0.06;
    const lx = Math.cos(a) * (R + braid + jitter);
    const ly = Math.sin(a) * (R + braid + jitter);
    const lz = Math.cos(a * 16 + strand * Math.PI) * 0.09;
    const nrm = unit(f.normals[ring]);
    const p = orient(lx, ly, lz, nrm);
    const d = orient(-Math.sin(a), Math.cos(a), strand ? 0.35 : -0.35, nrm);
    put(out, i, p[0], p[1], p[2], ring, d[0], d[1], d[2], f.ringColors[ring]);
  }
  return out;
}

/** Ledger: a bar chart of stacked rows, with a data helix pouring into it. */
function ledger(n, f) {
  const out = alloc(n);
  const stream = Math.floor(n * 0.28);
  const heights = f.heights;
  const total = heights.reduce((a, b) => a + b, 0);
  const cols = heights.length;
  let i = 0;
  heights.forEach((h, c) => {
    const count = Math.floor(((n - stream) * h) / total);
    const x0 = (c - (cols - 1) / 2) * f.spacing;
    for (let k = 0; k < count && i < n - stream; k += 1, i += 1) {
      const y = -f.base + rand(i) * h;
      const z = (rand(i + 9) - 0.5) * f.depth;
      const x = x0 + (rand(i + 5) - 0.5) * f.spacing * 0.7;
      const color = h > total / cols * 1.2 ? 0 : h > total / cols * 0.8 ? 2 : 1;
      put(out, i, x, y, z, 0, 1, (rand(i + 2) - 0.5) * 0.1, 0, color);
    }
  });
  for (; i < n; i += 1) {
    const t = rand(i + 11);
    const a = t * Math.PI * 2 * f.turns;
    const r = f.streamRadius * (0.85 + rand(i + 4) * 0.3);
    const y = f.streamTop - t * (f.streamTop + f.base * 0.5);
    put(out, i, Math.cos(a) * r, y, Math.sin(a) * r, 1, -Math.sin(a), -0.25, Math.cos(a), t > 0.6 ? 3 : 2);
  }
  return out;
}

/** Gauge: a 270° dial of radial ticks (red → brass → green), inner dashes, a needle. */
function gauge(n, f) {
  const out = alloc(n);
  const needle = Math.floor(n * 0.08);
  const inner = Math.floor(n * 0.18);
  const dial = n - needle - inner;
  for (let i = 0; i < n; i += 1) {
    if (i < dial) {
      const t = i / dial;
      const a = f.start - t * f.sweep;
      const r = f.radius + (rand(i) - 0.5) * f.band;
      const color = t < 0.33 ? 0 : t < 0.66 ? 2 : 1;
      put(out, i, Math.cos(a) * r, Math.sin(a) * r, (rand(i + 1) - 0.5) * 0.25, 0, Math.cos(a), Math.sin(a), 0, color);
    } else if (i < dial + inner) {
      const a = rand(i) * Math.PI * 2;
      const r = f.radius * 0.62;
      put(out, i, Math.cos(a) * r, Math.sin(a) * r, 0, 1, -Math.sin(a), Math.cos(a), 0, 3);
    } else {
      const t = rand(i);
      const a = f.needle;
      put(out, i, Math.cos(a) * t * f.radius * 0.85, Math.sin(a) * t * f.radius * 0.85, (rand(i + 3) - 0.5) * 0.06, 2, Math.cos(a), Math.sin(a), 0, 3);
    }
  }
  return out;
}

/** Radar: concentric rings, a rotating sweep and scattered blips (donors). */
function radar(n, f) {
  const out = alloc(n);
  const sweep = Math.floor(n * 0.2);
  const blips = Math.floor(n * 0.08);
  const rings = n - sweep - blips;
  for (let i = 0; i < n; i += 1) {
    if (i < rings) {
      const ring = i % f.rings;
      const a = rand(i) * Math.PI * 2;
      const r = ((ring + 1) / f.rings) * f.radius;
      put(out, i, Math.cos(a) * r, Math.sin(a) * r, 0, 0, -Math.sin(a), Math.cos(a), 0, ring === f.rings - 1 ? 1 : 3);
    } else if (i < rings + sweep) {
      const a = -rand(i) * f.sweepWidth;
      const r = Math.sqrt(rand(i + 7)) * f.radius;
      put(out, i, Math.cos(a) * r, Math.sin(a) * r, 0.02, 1, Math.cos(a), Math.sin(a), 0, 1);
    } else {
      const cluster = Math.floor(rand(i + 2) * f.blips);
      const ca = rand(cluster * 13.1) * Math.PI * 2;
      const cr = (0.25 + rand(cluster * 7.7) * 0.7) * f.radius;
      const x = Math.cos(ca) * cr + (rand(i + 4) - 0.5) * 0.18;
      const y = Math.sin(ca) * cr + (rand(i + 6) - 0.5) * 0.18;
      put(out, i, x, y, 0.05 + rand(i) * 0.25, 0, rand(i + 8) - 0.5, rand(i + 9) - 0.5, 1, 0);
    }
  }
  return out;
}

/** Iris: a sunburst eye of radial shards, a dashed orbit and a red pupil ring. */
function iris(n, f) {
  const out = alloc(n);
  const orbit = Math.floor(n * 0.16);
  const pupil = Math.floor(n * 0.07);
  const burst = n - orbit - pupil;
  for (let i = 0; i < n; i += 1) {
    if (i < burst) {
      const a = rand(i) * Math.PI * 2;
      const r = f.inner + Math.pow(rand(i + 3), 0.7) * (f.outer - f.inner);
      const z = Math.cos(((r - f.inner) / (f.outer - f.inner)) * Math.PI) * 0.35;
      put(out, i, Math.cos(a) * r, Math.sin(a) * r, z, 0, Math.cos(a), Math.sin(a), 0.4, rand(i + 5) < 0.18 ? 1 : 2);
    } else if (i < burst + orbit) {
      const a = rand(i) * Math.PI * 2;
      const r = f.outer * 1.28;
      put(out, i, Math.cos(a) * r, Math.sin(a) * r, 0, 1, -Math.sin(a), Math.cos(a), 0, 3);
    } else {
      const a = rand(i) * Math.PI * 2;
      put(out, i, Math.cos(a) * f.inner * 0.8, Math.sin(a) * f.inner * 0.8, 0.2, 2, -Math.sin(a), Math.cos(a), 0, 0);
    }
  }
  return out;
}

/** Galaxy: two spiral arms around a bright core. */
function galaxy(n, f) {
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    const arm = i % f.arms;
    const r = Math.pow(rand(i), 0.6) * f.radius;
    const a = r * f.twist + (arm / f.arms) * Math.PI * 2 + (rand(i + 3) - 0.5) * 0.5;
    const z = (rand(i + 5) - 0.5) * 0.3 * (1 - r / f.radius);
    const color = r < f.radius * 0.18 ? 3 : arm % 2 ? 1 : 2;
    put(out, i, Math.cos(a) * r, Math.sin(a) * r, z, 0, -Math.sin(a), Math.cos(a), 0, color);
  }
  return out;
}

/** Scatter: a far dust shell, so a section can take the whole stage. */
function scatter(n, f) {
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    const u = rand(i) * 2 - 1;
    const t = rand(i + 1) * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const r = f.radius * (0.7 + rand(i + 2) * 0.6);
    put(out, i, Math.cos(t) * s * r * 1.6, u * r, -f.depth - rand(i + 3) * f.depth, 0, rand(i + 4) - 0.5, rand(i + 5) - 0.5, rand(i + 6) - 0.5, Math.floor(rand(i + 7) * 4));
  }
  return out;
}

/** Helix: a double strand along X (the career path). */
function helix(n, f) {
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    const strand = i % 2;
    const t = rand(i);
    const a = t * f.turns * Math.PI * 2 + strand * Math.PI;
    const r = f.radius * (0.9 + rand(i + 1) * 0.2);
    put(out, i, (t - 0.5) * f.length, Math.cos(a) * r, Math.sin(a) * r, strand, 1, -Math.sin(a) * 0.6, Math.cos(a) * 0.6, strand ? 1 : 0);
  }
  return out;
}

/** Arches: three Moroccan horseshoe arches, one per door. */
function arches(n, f) {
  const out = alloc(n);
  const per = Math.floor(n / 3);
  for (let i = 0; i < n; i += 1) {
    const k = Math.min(2, Math.floor(i / per));
    const cx = (k - 1) * f.gap;
    const t = rand(i);
    const band = (rand(i + 2) - 0.5) * f.band;
    const arcShare = 0.55;
    let x; let y; let dx; let dy;
    if (t < arcShare) {
      const a = f.arcFrom + (t / arcShare) * (f.arcTo - f.arcFrom);
      const r = f.radius + band;
      x = cx + Math.cos(a) * r;
      y = f.spring + Math.sin(a) * r;
      dx = -Math.sin(a);
      dy = Math.cos(a);
    } else {
      const side = t < arcShare + (1 - arcShare) / 2 ? -1 : 1;
      const foot = Math.cos(f.arcFrom) * f.radius;
      x = cx + side * (foot + band);
      y = f.spring + Math.sin(f.arcFrom) * f.radius - rand(i + 4) * f.height;
      dx = (rand(i + 6) - 0.5) * 0.2;
      dy = 1;
    }
    put(out, i, x, y, (rand(i + 8) - 0.5) * 0.3, k, dx, dy, 0, f.colors[k]);
  }
  return out;
}

/** Braid: a ring of three strands twisting around each other. */
function braid(n, f) {
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    const s = i % 3;
    const a = rand(i) * Math.PI * 2;
    const phi = a * f.twists + (s * Math.PI * 2) / 3;
    const R = f.radius + Math.cos(phi) * f.tube;
    const z = Math.sin(phi) * f.tube;
    put(out, i, Math.cos(a) * R, Math.sin(a) * R, z, s, -Math.sin(a), Math.cos(a), Math.cos(phi) * 0.4, f.colors[s]);
  }
  return out;
}

export const BUILDERS = { armillary, ledger, gauge, radar, iris, galaxy, scatter, helix, arches, braid };
