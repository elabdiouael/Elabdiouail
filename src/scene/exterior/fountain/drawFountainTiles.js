import * as THREE from 'three';
import { crossPoints, mosaicTiles, starPoints } from '@/lib/zellige';

const STAR = starPoints();
const CROSS = crossPoints();
/** Tile size inside its cell; the rest is grout. */
const FILL = 0.93;

/** One face of the basin: rows of khatam stars in turning colors, each with a small heart. */
export function drawFountainTiles({ size, cells, grout, stars, cross, heart }) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cell = size / cells;
  const cut = (points, x, y, scale, color) => {
    ctx.beginPath();
    points.forEach(([px, py]) => ctx.lineTo((x + px * scale) * cell, (y + py * scale) * cell));
    ctx.fillStyle = color;
    ctx.fill();
  };
  ctx.fillStyle = grout;
  ctx.fillRect(0, 0, size, size);
  mosaicTiles(cells, cells, ['']).forEach(({ type, x, y, shade }) => {
    if (type === 'cross') return cut(CROSS, x, y, FILL, cross);
    cut(STAR, x, y, FILL, stars[(((x + 2 * y) % stars.length) + stars.length) % stars.length]);
    cut(STAR, x, y, FILL * 0.42, heart);
    // No two hand-cut tiles have the same glaze.
    return cut(STAR, x, y, FILL, `rgba(255, 255, 255, ${(shade * 0.14).toFixed(3)})`);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
