import * as THREE from 'three';

const cache = new Map();
const fract = (v) => v - Math.floor(v);
const hash = (x, y) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453);

/**
 * Woven low-pile wool rug: tight weft rows with per-knot tone jitter, a quiet
 * double border and two Berber accent bands. Returns { map, bump } canvases.
 */
export function getRugTextures(key, palette, size = 512) {
  if (cache.has(key)) return cache.get(key);
  const [base, mid, accent] = palette.map((c) => new THREE.Color(c));
  const color = document.createElement('canvas');
  const bump = document.createElement('canvas');
  color.width = bump.width = size;
  color.height = bump.height = size;
  const c = color.getContext('2d');
  const b = bump.getContext('2d');
  const knot = 4;
  const tmp = new THREE.Color();
  for (let y = 0; y < size; y += knot) {
    for (let x = 0; x < size; x += knot) {
      const u = x / size;
      const v = y / size;
      const edge = Math.min(u, v, 1 - u, 1 - v);
      let col = base;
      if (edge < 0.05) col = mid;
      else if (edge > 0.065 && edge < 0.075) col = accent;
      else if (Math.abs(v - 0.3) < 0.012 || Math.abs(v - 0.7) < 0.012) col = mid;
      const j = hash(x, y);
      tmp.copy(col).multiplyScalar(0.9 + j * 0.18);
      c.fillStyle = `#${tmp.getHexString()}`;
      c.fillRect(x, y, knot, knot);
      const g = Math.round(110 + j * 60 + ((y / knot) % 2) * 30);
      b.fillStyle = `rgb(${g},${g},${g})`;
      b.fillRect(x, y, knot, knot - 1);
    }
  }
  const map = new THREE.CanvasTexture(color);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(bump);
  const result = { map, bumpMap };
  cache.set(key, result);
  return result;
}
