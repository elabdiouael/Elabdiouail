import * as THREE from 'three';
import { STARS } from '@/config/stars.config';
import { starPoints } from '@/lib/zellige';

/** An eight-pointed star cut like a tile: thick, with bevelled edges, standing up. */
export function buildStar() {
  const { size, depth } = STARS;
  const shape = new THREE.Shape(starPoints().map(([x, y]) => new THREE.Vector2(x, y).multiplyScalar(size * 2)));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSegments: 2, bevelSize: depth * 0.35, bevelThickness: depth * 0.4, steps: 1 });
  return geometry.translate(0, 0, -depth / 2);
}
