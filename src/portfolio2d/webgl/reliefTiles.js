import * as THREE from 'three';

/** One beveled square zellige tile (extruded, centred, facing +Z). */
export function tileGeometry(size, depth) {
  const h = size / 2;
  const s = new THREE.Shape();
  s.moveTo(-h, -h);
  s.lineTo(h, -h);
  s.lineTo(h, h);
  s.lineTo(-h, h);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: depth * 0.6, bevelSize: size * 0.08, bevelSegments: 2 });
  g.center();
  return g;
}

/**
 * Zellige palette per tile: emerald field, blue 8-point-star motifs on a
 * diagonal lattice, travertine and brass accents at their centres.
 */
export function tileColor(col, row, colors) {
  const u = col % 6;
  const v = row % 6;
  const du = Math.abs(u - 2.5);
  const dv = Math.abs(v - 2.5);
  if (du + dv < 1.2) return colors.brass;
  if (du + dv < 2.2) return colors.blue;
  if (Math.abs(du - dv) < 0.6) return colors.travertine;
  return colors.emerald;
}

/** Seeded per-tile tilt (hand-cut irregularity), radians. */
export function tileTilt(i) {
  const s = Math.sin(i * 78.233) * 43758.5453;
  const r = s - Math.floor(s) - 0.5;
  return [r * 0.09, (Math.sin(i * 3.1) * 0.5) * 0.09];
}
