import * as THREE from 'three';

let ctx = null;
/** Title cards never change: read each one back from the GPU-side canvas only once. */
const still = new WeakMap();

/**
 * Average color of a screen source (video or canvas), sampled on an 8×8 canvas.
 * Returns a linear THREE.Color, or null if the source has no decoded frame yet.
 */
export function sampleScreenColor(source, target = new THREE.Color()) {
  if (!source || typeof document === 'undefined') return null;
  if (source.readyState !== undefined && source.readyState < 2) return null;
  if (still.has(source)) return target.copy(still.get(source));
  if (!ctx) {
    const c = document.createElement('canvas');
    c.width = 8;
    c.height = 8;
    ctx = c.getContext('2d', { willReadFrequently: true });
  }
  try {
    ctx.drawImage(source, 0, 0, 8, 8);
    const d = ctx.getImageData(0, 0, 8, 8).data;
    let r = 0;
    let g = 0;
    let b = 0;
    for (let i = 0; i < d.length; i += 4) {
      r += d[i];
      g += d[i + 1];
      b += d[i + 2];
    }
    const n = (d.length / 4) * 255;
    target.setRGB(r / n, g / n, b / n, THREE.SRGBColorSpace);
    if (source instanceof HTMLCanvasElement) still.set(source, target.clone());
    return target;
  } catch {
    return null; // tainted / not ready
  }
}
