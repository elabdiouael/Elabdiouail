import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';

/**
 * The museum's whole physics: boxes that stand still (or slide, like the doors) and one
 * upright capsule, the visitor. Everything solid here is a box, so a general physics
 * engine would only be a large download.
 */
const solids = new Set();

const _corner = new THREE.Vector3();
const _a = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _onLine = new THREE.Vector3();
const _onBox = new THREE.Vector3();
const _push = new THREE.Vector3();
const _turn = new THREE.Matrix3();

/** Projections back and forth between the capsule's axis and the box; two would do for upright boxes. */
const CLOSEST_ITERATIONS = 4;
const TOUCHING = 1e-6;

/** Turns a vector by the rotation of a matrix (transformDirection would also normalize it). */
const rotate = (v, matrix) => v.applyMatrix3(_turn.setFromMatrix4(matrix));

class Solid {
  constructor(half, matrix) {
    this.half = new THREE.Vector3(...half);
    this.bounds = new THREE.Box3();
    this.toLocal = new THREE.Matrix4();
    this.toWorld = new THREE.Matrix4();
    this.place(matrix);
  }

  /** World matrix of the box (position and rotation, no scale). */
  place(matrix) {
    this.toWorld.copy(matrix);
    this.toLocal.copy(matrix).invert();
    this.bounds.makeEmpty();
    for (let i = 0; i < 8; i += 1) {
      _corner.set(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1).multiply(this.half);
      this.bounds.expandByPoint(_corner.applyMatrix4(matrix));
    }
  }

  /** Slides the box to a new center, keeping its rotation. */
  moveTo(center) {
    this.place(this.toWorld.setPosition(center));
  }

  /** How far (world-space vector) an upright capsule centered on `p` must move to stop touching the box, or null. */
  pushOut(p, halfHeight, radius) {
    const { min, max } = this.bounds;
    if (p.x + radius < min.x || p.x - radius > max.x || p.z + radius < min.z || p.z - radius > max.z) return null;
    if (p.y + halfHeight + radius < min.y || p.y - halfHeight - radius > max.y) return null;

    _a.set(p.x, p.y - halfHeight, p.z).applyMatrix4(this.toLocal);
    _axis.set(0, 2 * halfHeight, 0).transformDirection(this.toLocal);
    let along = halfHeight;
    for (let i = 0; i < CLOSEST_ITERATIONS; i += 1) {
      _onLine.copy(_a).addScaledVector(_axis, along);
      _onBox.copy(_onLine).clamp(_push.copy(this.half).negate(), this.half);
      along = THREE.MathUtils.clamp(_push.copy(_onBox).sub(_a).dot(_axis), 0, 2 * halfHeight);
    }
    _onLine.copy(_a).addScaledVector(_axis, along);
    _push.copy(_onLine).sub(_onBox);
    const gap = _push.length();
    if (gap >= radius) return null;
    if (gap > TOUCHING) _push.multiplyScalar((radius - gap) / gap);
    else this.nearestFace(_onLine, radius);
    return rotate(_push, this.toWorld);
  }

  /** The axis went inside the box (a very long frame): leave through the closest face. */
  nearestFace(point, radius) {
    const depth = ['x', 'y', 'z'].map((k) => this.half[k] - Math.abs(point[k]));
    const k = ['x', 'y', 'z'][depth.indexOf(Math.min(...depth))];
    _push.set(0, 0, 0);
    _push[k] = Math.sign(point[k] || 1) * (Math.min(...depth) + radius);
  }
}

/** Adds a box: `half` = half extents, `matrix` = its world matrix. Returns it, to be moved or removed. */
export function addSolid(half, matrix) {
  const solid = new Solid(half, matrix);
  solids.add(solid);
  return solid;
}

export const removeSolid = (solid) => solids.delete(solid);

/** Moves `position` out of everything it touches and cancels the speed into it. */
export function resolveCapsule(position, velocity) {
  const { capsuleHalfHeight, capsuleRadius, collision } = PLAYER_CONFIG;
  for (let i = 0; i < collision.iterations; i += 1) {
    let touched = false;
    solids.forEach((solid) => {
      const push = solid.pushOut(position, capsuleHalfHeight, capsuleRadius);
      if (!push) return;
      touched = true;
      const depth = push.length();
      const up = push.y / depth;
      if (up > collision.floorUp) {
        // Standing on it: rise straight up, so nobody slides down a ramp.
        position.y += depth / up;
        velocity.y = Math.max(0, velocity.y);
        return;
      }
      position.add(push);
      const into = velocity.dot(push) / depth;
      if (into < 0) velocity.addScaledVector(push, -into / depth);
    });
    if (!touched) return;
  }
}
