import * as THREE from 'three';

const xf = new THREE.Vector4();
const cache = new WeakMap();

/** Where a formation sits: beside the panel on wide screens, centered and smaller on portrait ones. */
export function formationXform(f, portrait) {
  const p = f.place ?? {};
  return portrait
    ? xf.set(p.mobileX ?? 0, p.mobileY ?? p.y ?? 0, p.z ?? 0, p.mobileScale ?? 0.62)
    : xf.set(p.x ?? 0, p.y ?? 0, p.z ?? 0, p.scale ?? 1);
}

/** The four per-part spins of a formation as vec4(axis, radians per second), cached. */
export function spinUniforms(f) {
  if (!cache.has(f)) {
    const parts = [0, 1, 2, 3].map((i) => {
      const s = f.spin?.[i] ?? f.spin?.[0] ?? [0, 1, 0, 0];
      return new THREE.Vector4(s[0], s[1], s[2], s[3]);
    });
    cache.set(f, parts);
  }
  return cache.get(f);
}
