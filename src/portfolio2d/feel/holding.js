import * as THREE from 'three';
import { FEEL } from '@/config/feel.config';

const { range, recentre } = FEEL.tilt;
const { clamp, degToRad } = THREE.MathUtils;
const FULL = Math.sin(degToRad(range));
const BACK = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2); // the camera looks out of the back of the phone
const Z = new THREE.Vector3(0, 0, 1);
const euler = new THREE.Euler();
const turn = new THREE.Quaternion();
const ahead = new THREE.Vector3();

/**
 * How the phone is held, compared with how it has been held lately. Working with whole rotations keeps
 * it steady however the phone is held: flat on a table, upright, or on its side.
 */
export function createHolding() {
  const now = new THREE.Quaternion();
  const middle = new THREE.Quaternion();
  let known = false;
  return {
    /** Reads a `deviceorientation` event. */
    read({ alpha, beta, gamma }) {
      if (beta === null || gamma === null) return; // a computer without sensors
      euler.set(degToRad(beta), degToRad(alpha ?? 0), degToRad(-gamma), 'YXZ');
      const screen = window.screen.orientation?.angle ?? window.orientation ?? 0;
      now.setFromEuler(euler).multiply(BACK).multiply(turn.setFromAxisAngle(Z, -degToRad(screen)));
      if (!known) middle.copy(now);
      known = true;
    },
    /** Writes the lean, -1..1 to the right and up, into `out`; false until the phone has spoken. */
    lean(out, dt) {
      if (!known) return false;
      middle.slerp(now, 1 - Math.exp(-recentre * dt));
      ahead.set(0, 0, -1).applyQuaternion(turn.copy(middle).invert().multiply(now));
      out.x = clamp(ahead.x / FULL, -1, 1);
      out.y = clamp(ahead.y / FULL, -1, 1);
      return true;
    },
  };
}
