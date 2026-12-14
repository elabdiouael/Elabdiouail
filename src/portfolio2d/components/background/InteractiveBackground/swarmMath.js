import * as THREE from 'three';

/** Deterministic 0–1 hash per tile. */
export function hash(i) {
  const x = Math.sin(i * 91.345 + 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export const smooth = (t) => t * t * (3 - 2 * t);

/** Picks palette colors by weight for every tile (deterministic, mood-dependent). */
export function paletteColors(n, palette) {
  const out = new Float32Array(n * 3);
  const c = new THREE.Color();
  const cum = [];
  palette.weights.reduce((acc, w, i) => (cum[i] = acc + w), 0);
  const total = cum[cum.length - 1];
  for (let i = 0; i < n; i += 1) {
    const r = hash(i * 3.71 + 0.5) * total;
    const k = cum.findIndex((x) => r <= x);
    c.set(palette.colors[k < 0 ? 0 : k]);
    const l = 0.9 + hash(i + 77) * 0.2;
    out.set([c.r * l, c.g * l, c.b * l], i * 3);
  }
  return out;
}

/** Per-frame group transform of a formation: rotation, offset and scale. */
export function groupTransform(name, f, t, ptr, narrow, out) {
  const e = out.euler;
  out.offset.set(0, 0, 0);
  out.scale = 1;
  if (name === 'rosette') {
    e.set(ptr.y * 0.28, ptr.x * 0.4, t * f.spin);
    out.offset.x = narrow ? 0 : f.x;
    out.offset.y = narrow ? f.mobileY ?? 0 : f.y ?? 0;
    out.scale = narrow ? f.mobileScale : 1;
  } else if (name === 'storm') {
    e.set(ptr.y * 0.06, Math.sin(t * f.swingSpeed) * f.swing + ptr.x * 0.08, 0);
  } else if (name === 'sphere') {
    e.set(0.35 + ptr.y * 0.2, t * f.spin + ptr.x * 0.5, 0);
    out.offset.x = narrow ? f.mobileX : f.x;
    out.scale = narrow ? f.mobileScale : 1;
  } else if (name === 'word') {
    e.set(-ptr.y * f.tilt, ptr.x * f.tilt * 1.6 + Math.sin(t * f.sway) * f.tilt, 0);
    out.offset.set(0, narrow ? f.mobileY : f.y, 0);
    out.scale = narrow ? f.mobileScale : 1;
  } else if (name === 'helix') {
    e.set(t * f.spin, 0, 0.12);
    out.scale = narrow ? 0.7 : 1;
  } else {
    e.set(f.tilt, 0, 0);
    out.offset.set(0, f.y, -1.5);
  }
  out.quat.setFromEuler(e);
  return out;
}

export function makeTransform() {
  return { euler: new THREE.Euler(), quat: new THREE.Quaternion(), offset: new THREE.Vector3(), scale: 1 };
}
