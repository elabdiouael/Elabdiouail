import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ROBOT } from '@/config/robot.config';

const { body: B } = ROBOT;
const curve = new THREE.CatmullRomCurve3(B.profile.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
const SAMPLES = curve.getPoints(48);

/** Body radius at height y. */
const radiusAt = (y) => SAMPLES.reduce((best, p) => (Math.abs(p.y - y) < Math.abs(best.y - y) ? p : best)).x;
const ring = (y, tube, proud = 0.002) => new THREE.TorusGeometry(radiusAt(y) + proud, tube, 10, 48).rotateX(Math.PI / 2).translate(0, y, 0);
const disc = (r, h, x, y = 0) => new THREE.CylinderGeometry(r, r, h, 28).rotateZ(Math.PI / 2).translate(x, y, 0);

/** Ceramic egg, brass rings and the soft light it hovers on. */
export function buildBodyParts() {
  const { band, collar } = B;
  const profile = SAMPLES.map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  const strip = Array.from({ length: 7 }, (_, i) => {
    const y = THREE.MathUtils.lerp(band.y[0], band.y[1], i / 6);
    return new THREE.Vector2(radiusAt(y) + band.proud, y);
  });
  return {
    ceramic: new THREE.LatheGeometry(profile, 48),
    band: new THREE.LatheGeometry(strip, 48),
    brass: mergeGeometries([
      ring(band.y[0], 0.006), ring(band.y[1], 0.006),
      new THREE.TorusGeometry(collar.radius, collar.tube, 10, 40).rotateX(Math.PI / 2).translate(0, collar.y, 0),
      new THREE.TorusGeometry(0.105, 0.008, 10, 40).rotateX(Math.PI / 2).translate(0, -0.016, 0),
    ]),
    glow: new THREE.CylinderGeometry(0.075, 0.062, 0.014, 32).translate(0, -0.012, 0),
    star: buildStar(),
  };
}

/** Khatam star on its chest. */
function buildStar() {
  const { radius, y, z, depth, tilt } = B.star;
  const shape = new THREE.Shape(Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8;
    const r = i % 2 ? radius * 0.765 : radius;
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
  }));
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).rotateX(tilt).translate(0, y, z);
}

/** Head in its own space (origin at its center): shell, visor, ears, fez. */
export function buildHeadParts() {
  const { head, visor, fez } = B;
  const [sx, sy, sz] = head.scale;
  const r = head.radius;
  const earX = r * sx;
  return {
    ceramic: new THREE.SphereGeometry(r, 48, 36).scale(sx, sy, sz),
    visor: new THREE.SphereGeometry(r * visor.proud, 48, 28, Math.PI / 2 - visor.phi / 2, visor.phi, visor.center - visor.theta / 2, visor.theta).scale(sx, sy, sz),
    brass: mergeGeometries([-1, 1].flatMap((s) => [
      disc(0.048, 0.03, s * (earX - 0.002)),
      new THREE.SphereGeometry(0.02, 16, 12).translate(s * (earX + 0.014), 0, 0),
    ])),
    felt: mergeGeometries([
      new THREE.CylinderGeometry(fez.top, fez.bottom, fez.height, 40),
      new THREE.TorusGeometry(fez.top - 0.004, 0.004, 8, 40).rotateX(Math.PI / 2).translate(0, fez.height / 2, 0),
    ]),
    /** Button and cord lying on top of the fez, from its center to the edge. */
    cord: mergeGeometries([
      new THREE.SphereGeometry(0.009, 12, 8).translate(0, fez.height / 2 + 0.003, 0),
      new THREE.CylinderGeometry(0.0035, 0.0035, fez.top, 8).rotateZ(Math.PI / 2).translate(fez.top / 2, fez.height / 2 + 0.004, 0),
    ]),
    /** Cord, knot and silk hanging from the edge (origin) it swings from. */
    tassel: mergeGeometries([
      new THREE.CylinderGeometry(0.0035, 0.0035, 0.075, 8).translate(0, -0.0375, 0),
      new THREE.SphereGeometry(0.009, 12, 8).translate(0, -0.078, 0),
      new THREE.CylinderGeometry(0.007, 0.013, 0.05, 14).translate(0, -0.106, 0),
    ]),
  };
}

/** One floating mitten; `side` = 1 right, -1 left (thumb toward the body). */
export function buildHandParts(side) {
  return {
    ceramic: mergeGeometries([
      new THREE.SphereGeometry(0.05, 24, 18).scale(0.86, 1.1, 0.7),
      new THREE.SphereGeometry(0.02, 14, 10).scale(1, 1.4, 1).rotateZ(side * -0.7).translate(side * 0.043, 0.012, 0.008),
    ]),
    brass: new THREE.TorusGeometry(0.03, 0.007, 8, 28).rotateX(Math.PI / 2).translate(0, -0.05, 0),
  };
}
