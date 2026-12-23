import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { starPoints } from '@/lib/zellige';

const SIDES = 8;
const lathe = (points, sides = SIDES) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), sides);
const BELLY = [[0.055, 0], [0.105, 0.06], [0.128, 0.13], [0.115, 0.2], [0.07, 0.255]];

/** Lantern around its light (origin): solid mounts, pierced belly, and the glowing glass inside. */
export function buildLantern() {
  const belly = BELLY.map(([r, y]) => [r, y - 0.13]);
  return {
    solid: mergeGeometries([
      lathe([[0, -0.2], [0.008, -0.192], [0.004, -0.178], [0.02, -0.165], [0.034, -0.15], [0.06, -0.142], [0.058, -0.126]], 24),
      lathe([[0.078, 0.122], [0.076, 0.134], [0.05, 0.15], [0.044, 0.176], [0.02, 0.21], [0.006, 0.222], [0, 0.224]], 24),
      new THREE.TorusGeometry(0.0125, 0.0028, 8, 20).translate(0, 0.234, 0),
    ]),
    belly: lathe(belly),
    glass: lathe(belly.map(([r, y]) => [r * 0.93, y])),
    chain: new THREE.CylinderGeometry(0.0028, 0.0028, 1, 6).translate(0, 0.5, 0),
  };
}

/** Alpha map of the pierced brass: black = cut out. `cols` × `rows` khatam stars with small holes between. */
export function createPiercedTexture(size = 512, cols = 16, rows = 5) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#000';
  const [cw, ch] = [size / cols, size / rows];
  const cut = (x, y, k) => {
    ctx.beginPath();
    starPoints().forEach(([px, py]) => ctx.lineTo((x + px * k) * cw, (y + py * k) * ch));
    ctx.fill();
  };
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i <= cols; i += 1) {
      cut(i, j + 0.5, 0.72);
      if (j) cut(i + 0.5, j, 0.3);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}
