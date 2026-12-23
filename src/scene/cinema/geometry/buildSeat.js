import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { boxProjectUVs } from '@/utils/boxProjectUVs';

const CHANNELS = 5;
const smooth = THREE.MathUtils.smoothstep;

function box(size, pos, radius, rotX = 0, segments = 2) {
  const r = Math.min(radius, ...size.map((v) => v / 2 - 0.001));
  const geo = new RoundedBoxGeometry(size[0], size[1], size[2], segments, r);
  geo.rotateX(rotX);
  geo.translate(...pos);
  return geo;
}

/** Contact darkening baked in vertex colors: crevices near the floor, the arms and the seat/back fold. */
function paintOcclusion(geo, s) {
  const p = geo.attributes.position;
  const color = new Float32Array(p.count * 3);
  const inner = s.width / 2 - s.arm;
  for (let i = 0; i < p.count; i += 1) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const floor = 0.35 + 0.65 * smooth(y, 0.02, 0.5);
    const fold = y > s.seatHeight - 0.02 ? 0.55 + 0.45 * smooth(Math.hypot(y - s.seatHeight, Math.max(0, z + 0.2)), 0, 0.3) : 1;
    const wall = y < s.armHeight - 0.03 && z > -0.2 ? 0.7 + 0.3 * smooth(inner - Math.abs(x), 0, 0.12) : 1;
    color.fill(floor * fold * (Math.abs(x) < inner ? wall : 1), i * 3, i * 3 + 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(color, 3));
}

const merge = (parts) => {
  const out = mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)), false);
  parts.forEach((g) => g.dispose());
  return out;
};

/**
 * One cinema recliner facing +Z, origin on the floor under its center:
 * { velvet, trim, glow } geometries — channel-tufted back, headrest, plump
 * seat, padded arms, dark plinth and a brass cup ring with a glowing rim.
 */
export function buildSeat(s) {
  const inner = s.width - s.arm * 2;
  const backBase = new THREE.Vector3(0, s.seatHeight - 0.04, -s.depth / 2 + 0.3);
  const lean = new THREE.Matrix4()
    .makeTranslation(backBase.x, backBase.y, backBase.z)
    .multiply(new THREE.Matrix4().makeRotationX(-s.recline));
  const backLen = (s.height - backBase.y) / Math.cos(s.recline);

  const velvet = [
    box([inner - 0.01, 0.19, 0.62], [0, s.seatHeight - 0.075, 0.12], 0.065, 0.05, 3),
    box([inner - 0.03, 0.27, 0.11], [0, 0.23, s.depth / 2 - 0.09], 0.05, 0.14),
    ...[-1, 1].map((side) => box([s.arm, 0.3, 0.72], [side * (s.width / 2 - s.arm / 2), s.armHeight - 0.15, 0.06], 0.05, 0, 3)),
  ];
  const channel = inner / CHANNELS;
  for (let i = 0; i < CHANNELS; i += 1) {
    const x = (i - (CHANNELS - 1) / 2) * channel;
    velvet.push(box([channel - 0.004, backLen - 0.12, 0.17], [x, (backLen - 0.12) / 2, 0.02], 0.07, 0, 3).applyMatrix4(lean));
  }
  velvet.push(box([inner + 0.06, backLen, 0.09], [0, backLen / 2, -0.09], 0.04).applyMatrix4(lean));
  velvet.push(box([inner - 0.08, 0.2, 0.13], [0, backLen - 0.13, 0.085], 0.06, 0, 3).applyMatrix4(lean));

  const trim = [
    box([s.width - 0.06, 0.2, s.depth - 0.26], [0, 0.11, -0.02], 0.02),
    ...[-1, 1].map((side) => box([s.arm - 0.03, 0.26, 0.6], [side * (s.width / 2 - s.arm / 2), 0.2, 0.04], 0.015)),
  ];
  const cup = [s.width / 2 - s.arm / 2, s.armHeight + 0.001, 0.31];
  trim.push(new THREE.CylinderGeometry(0.042, 0.042, 0.006, 20).translate(...cup));
  const glow = new THREE.TorusGeometry(0.045, 0.0035, 6, 24).rotateX(Math.PI / 2).translate(cup[0], cup[1] + 0.003, cup[2]);

  const out = { velvet: merge(velvet), trim: merge(trim), glow };
  boxProjectUVs(out.velvet, 1);
  [out.velvet, out.trim].forEach((g) => paintOcclusion(g, s));
  return out;
}
