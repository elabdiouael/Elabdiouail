import * as THREE from 'three';

let cached = null;

/** Soft rounded-rectangle falloff (dark center → transparent edge), shared by all decals. */
export function getContactShadowTexture(size) {
  if (cached || typeof document === 'undefined') return cached;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = Math.abs((x + 0.5) / size - 0.5) * 2;
      const v = Math.abs((y + 0.5) / size - 0.5) * 2;
      const d = Math.pow(Math.pow(u, 4) + Math.pow(v, 4), 0.25);
      const a = Math.pow(THREE.MathUtils.clamp(1 - d, 0, 1), 1.6);
      img.data.set([0, 0, 0, Math.round(a * 255)], (y * size + x) * 4);
    }
  }
  ctx.putImageData(img, 0, 0);
  cached = new THREE.CanvasTexture(canvas);
  return cached;
}
