import * as THREE from 'three';
import { CARPET } from '@/config/carpet.config';
import { starPoints, tileNoise } from '@/lib/zellige';

const { canvas: SIZE, knot, ...DYES } = CARPET.weave;
const STAR = starPoints();

function star(c, x, y, r, fill, line) {
  c.beginPath();
  STAR.forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](x + px * r * 2, y + py * r * 2));
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (!line) return;
  c.strokeStyle = line;
  c.lineWidth = Math.max(2, r * 0.09);
  c.stroke();
}

function diamond(c, x, y, w, h, fill) {
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w, y);
  c.lineTo(x, y + h);
  c.lineTo(x - w, y);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

/** Stripes of the border from the edge inwards: [share of the width, dye]. */
const BANDS = [[0, 'dark'], [0.022, 'star'], [0.034, 'ground'], [0.15, 'star'], [0.162, 'ivory'], [0.178, 'field']];

/** Diamonds and stars walking round the border. */
function border(c, w, h, dye) {
  const mid = w * 0.092;
  const stepX = (w - mid * 2) / 8;
  const stepY = (h - mid * 2) / 16;
  const put = (x, y, i) => (i % 2 ? diamond(c, x, y, w * 0.034, w * 0.046, dye.ivory) : star(c, x, y, w * 0.044, dye.leaf, dye.star));
  for (let i = 0; i <= 8; i += 1) [mid, h - mid].forEach((y) => put(mid + stepX * i, y, i));
  for (let i = 1; i < 16; i += 1) [mid, w - mid].forEach((x) => put(x, mid + stepY * i, i));
}

/** The khatam in the middle, two smaller ones on its axis, a sky of little stars around. */
function field(c, w, h, dye) {
  for (let j = 0; j < 13; j += 1) {
    for (let i = 0; i < 6; i += 1) star(c, w * (0.235 + i * 0.106 + (j % 2 ? 0.053 : 0)) % (w * 0.8), h * (0.15 + j * 0.0585), w * 0.011, dye.star);
  }
  diamond(c, w / 2, h / 2, w * 0.29, h * 0.33, dye.ground);
  diamond(c, w / 2, h / 2, w * 0.262, h * 0.298, dye.dark);
  [[0.245, 0.09], [0.755, 0.09]].forEach(([y, r]) => {
    star(c, w / 2, h * y, w * r, dye.leaf, dye.star);
    star(c, w / 2, h * y, w * r * 0.45, dye.ivory);
  });
  [[0.215, 'star'], [0.19, 'ground'], [0.135, 'ivory'], [0.115, 'leaf'], [0.06, 'star'], [0.03, 'dark']].forEach(([r, name], i) => star(c, w / 2, h / 2, w * r, dye[name], i === 1 ? dye.ivory : undefined));
}

/** Every knot a little lighter or darker than its neighbour, in rows. */
function knots(c, w, h) {
  const picture = c.getImageData(0, 0, w, h);
  const { data } = picture;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const row = Math.floor(y / knot);
      const shade = 0.86 + tileNoise(Math.floor(x / knot), row) * 0.2 - (y % knot === 0 ? 0.1 : 0);
      const at = (y * w + x) * 4;
      for (let k = 0; k < 3; k += 1) data[at + k] *= shade;
    }
  }
  c.putImageData(picture, 0, 0);
}

/** The carpet's picture as a canvas texture. `dyes` = 'wool' or 'gold'. */
export function weaveCarpet(dyes = 'wool') {
  const [w, h] = SIZE;
  const dye = DYES[dyes];
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d', { willReadFrequently: true });
  BANDS.forEach(([inset, name]) => {
    c.fillStyle = dye[name];
    c.fillRect(w * inset, w * inset, w * (1 - inset * 2), h - w * inset * 2);
  });
  field(c, w, h, dye);
  border(c, w, h, dye);
  knots(c, w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}
