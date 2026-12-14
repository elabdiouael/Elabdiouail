import * as THREE from 'three';
import { polygonPoints, starPoints } from '../zellige/geometry';

const shapeFrom = (pts, scale) => {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x * scale, -y * scale) : s.moveTo(x * scale, -y * scale)));
  s.closePath();
  return s;
};

const extrude = (shape, depth, bevel) => {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 3, curveSegments: 4,
  });
  g.center();
  return g;
};

/**
 * Hand-cut zellige medallion parts (unit radius): a 16-point travertine back
 * plate, 16 lozenge tiles around an 8-point khatam, and an octagon inset.
 * Lozenges carry a small seeded tilt so glints break up like real cut tiles.
 */
export function buildMedallion({ tiles, depth, bevel }) {
  const plate = extrude(shapeFrom(starPoints(16, 5, 1), 1.12), depth * 0.5, bevel * 0.6);
  const star = extrude(shapeFrom(starPoints(8, 2, 1), 0.56), depth, bevel);
  const inset = extrude(shapeFrom(polygonPoints(8, 1, Math.PI / 8), 0.2), depth * 0.7, bevel * 0.7);
  const lozenge = extrude(shapeFrom([[0, -1], [0.38, 0], [0, 1], [-0.38, 0]], 0.2), depth * 0.8, bevel * 0.7);
  const placements = Array.from({ length: tiles }, (_, i) => {
    const a = (i / tiles) * Math.PI * 2;
    const r = 0.82;
    const seed = Math.sin(i * 12.9898) * 43758.5453;
    const jitter = (seed - Math.floor(seed) - 0.5) * 0.12;
    return { position: [Math.cos(a) * r, Math.sin(a) * r, 0.02], rotation: [jitter, -jitter * 0.7, a - Math.PI / 2], tone: i % 2 };
  });
  return { plate, star, inset, lozenge, placements, dispose: () => [plate, star, inset, lozenge].forEach((g) => g.dispose()) };
}
