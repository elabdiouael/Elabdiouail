import * as THREE from 'three';
import { glyphPoints } from '@/portfolio2d/components/background/InteractiveBackground/glyphPoints';

/**
 * Static target layouts for the zellige swarm. Each builder fills a position
 * (xyz) and orientation (quaternion) per tile; the stage then applies a
 * time-dependent group transform and blends between two formations.
 */
const v = new THREE.Vector3();
const q = new THREE.Quaternion();
const e = new THREE.Euler();
const m = new THREE.Matrix4();
const UP = new THREE.Vector3(0, 1, 0);

function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function write(out, i, p, quat) {
  out.pos.set([p.x, p.y, p.z], i * 3);
  out.quat.set([quat.x, quat.y, quat.z, quat.w], i * 4);
}

const alloc = (n) => ({ pos: new Float32Array(n * 3), quat: new Float32Array(n * 4) });

/** Khatam rosette: 8-fold rings with a star-shaped radius, domed toward the camera. */
function rosette(n, f) {
  const out = alloc(n);
  let i = 0;
  for (let ring = 0; i < n; ring += 1) {
    const count = 8 * (ring + 1);
    const base = ((ring + 0.6) / f.rings) * f.radius;
    for (let k = 0; k < count && i < n; k += 1, i += 1) {
      const a = (k / count) * Math.PI * 2 + (ring % 2 ? Math.PI / count : 0);
      const r = base * (1 + f.petal * Math.cos(8 * a));
      v.set(Math.cos(a) * r, Math.sin(a) * r, -f.dome * ring * ring * 0.08);
      e.set(0, 0, a + (ring % 2 ? Math.PI / 4 : 0));
      write(out, i, v, q.setFromEuler(e));
    }
  }
  return out;
}

/** Storm: a loose shell around the viewer, random orientations. */
function storm(n, f) {
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    const u = rand(i + 1) * 2 - 1;
    const t = rand(i + 7) * Math.PI * 2;
    const r = f.radius * (0.55 + rand(i + 13) * 0.45);
    const s = Math.sqrt(1 - u * u);
    v.set(Math.cos(t) * s * r * 1.4, u * r * 0.75, Math.sin(t) * s * f.depth - f.depth * 0.85);
    e.set(rand(i + 3) * 6.3, rand(i + 5) * 6.3, rand(i + 9) * 6.3);
    write(out, i, v, q.setFromEuler(e));
  }
  return out;
}

/** Fibonacci sphere, tiles facing outward like a mosaic globe. */
function sphere(n, f) {
  const out = alloc(n);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i += 1) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    v.set(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r).multiplyScalar(f.radius);
    m.lookAt(v, new THREE.Vector3(), UP);
    write(out, i, v, q.setFromRotationMatrix(m));
  }
  return out;
}

/** Double helix along X (pairs with the horizontal journey). */
function helix(n, f) {
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    const strand = i % 2;
    const t = Math.floor(i / 2) / Math.ceil(n / 2);
    const a = t * f.turns * Math.PI * 2 + strand * Math.PI;
    v.set((t - 0.5) * f.length, Math.cos(a) * f.radius, Math.sin(a) * f.radius);
    e.set(a, 0, Math.PI / 4);
    write(out, i, v, q.setFromEuler(e));
  }
  return out;
}

/** Tiled floor below the work list (the wave is animated per frame). */
function floor(n, f) {
  const out = alloc(n);
  const rows = Math.ceil(n / f.cols);
  for (let i = 0; i < n; i += 1) {
    const c = i % f.cols;
    const r = Math.floor(i / f.cols);
    v.set((c - (f.cols - 1) / 2) * f.spacing, 0, (r - rows / 2) * f.spacing);
    write(out, i, v, q.setFromEuler(e.set(-Math.PI / 2, 0, 0)));
  }
  return out;
}

/** A word spelled in tiles (sampled from canvas type); falls back to the storm off-client. */
function word(n, f) {
  const glyphs = glyphPoints(f.text, n, f.sample);
  if (!glyphs) return storm(n, { radius: f.width / 2, depth: 2 });
  const out = alloc(n);
  for (let i = 0; i < n; i += 1) {
    v.set(glyphs.points[i * 2] * f.width, glyphs.points[i * 2 + 1] * f.width, (rand(i + 21) - 0.5) * f.jitter);
    e.set((rand(i + 4) - 0.5) * f.jitter, (rand(i + 8) - 0.5) * f.jitter, i % 2 ? Math.PI / 4 : 0);
    write(out, i, v, q.setFromEuler(e));
  }
  return out;
}

const BUILDERS = { rosette, storm, sphere, helix, floor, word };

/** Builds every formation once for `n` tiles. */
export function buildFormations(n, config) {
  return Object.fromEntries(Object.entries(BUILDERS).map(([k, fn]) => [k, fn(n, config[k])]));
}
