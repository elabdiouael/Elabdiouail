import * as THREE from 'three';

/** Beveled glazed tiles: a square zellige "chip" and an 8-point khatam star. */
function starShape(points, inner) {
  const s = new THREE.Shape();
  for (let i = 0; i <= points * 2; i += 1) {
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / points / 2;
    const r = i % 2 ? inner : 1;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return s;
}

function squareShape() {
  const s = new THREE.Shape();
  s.moveTo(-1, -1);
  s.lineTo(1, -1);
  s.lineTo(1, 1);
  s.lineTo(-1, 1);
  s.closePath();
  return s;
}

function extrude(shape, size, depth) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth: depth / size, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 2, curveSegments: 1 });
  geo.center();
  geo.scale(size / 2, size / 2, size / 2);
  geo.computeVertexNormals();
  return geo;
}

export function buildTileGeometries(size, depth) {
  return {
    square: extrude(squareShape(), size * 0.86, depth),
    star: extrude(starShape(8, 0.72), size * 1.05, depth),
  };
}
