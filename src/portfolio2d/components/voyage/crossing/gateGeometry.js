import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { starPoints } from '@/lib/zellige';
import { outline, walkOutline } from '@/portfolio2d/components/voyage/crossing/outlines';

const { frames, tiles, stones } = CROSSING;
const seeded = (i, k) => { const v = Math.sin(i * 91.7 + k * 217.3 + 4.1) * 43758.5453; return v - Math.floor(v); };

/**
 * Every tile of one crossing in one draw call, the farthest first.
 *   aAt   frame tile: [x, y on the outline (-1..1), angle of the edge, frame number]
 *         stone:      [column (-1..1), 0..1 along the row, 0, -1]
 *   aRow  0 = inner row, 1 = outer row
 */
export function buildGate(shape, isTouch, size) {
  const count = isTouch ? tiles.countTouch : tiles.count;
  const rows = isTouch ? stones.rowsTouch : stones.rows;
  const at = [];
  const row = [];
  for (let r = rows - 1; r >= 0; r -= 1) {
    for (let c = 0; c < stones.columns; c += 1) {
      at.push((c / (stones.columns - 1)) * 2 - 1, (r + (c % 2) * 0.5) / rows, 0, -1);
      row.push(0);
    }
  }
  const around = walkOutline(outline(shape), count, size);
  for (let f = frames - 1; f >= 0; f -= 1) {
    [1, 0].forEach((outer) => around.forEach(([x, y, angle]) => {
      at.push(x, y, angle, f);
      row.push(outer);
    }));
  }

  const star = new THREE.ShapeGeometry(new THREE.Shape(starPoints().map(([x, y]) => new THREE.Vector2(x, y))));
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = star.index;
  geo.setAttribute('position', star.getAttribute('position'));
  geo.setAttribute('aAt', new THREE.InstancedBufferAttribute(new Float32Array(at), 4));
  geo.setAttribute('aRow', new THREE.InstancedBufferAttribute(new Float32Array(row), 1));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: row.length * 4 }, (_, i) => seeded(Math.floor(i / 4), i % 4)), 4));
  geo.instanceCount = row.length;
  return geo;
}

/** The opening of the last frame, filled: where the next world shows through. */
export const buildOpening = (shape) => new THREE.ShapeGeometry(new THREE.Shape(outline(shape).map(([x, y]) => new THREE.Vector2(x, y))));
