import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { MUSEUM } from '@/config/museum.config';
import { wallMount } from '@/data/placements';

const STRIP = 0.012;

function wallStrip(mount, localX, localY, localZ, length) {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, mount.rotation[1], 0));
  const pos = new THREE.Vector3(localX, localY, localZ).applyQuaternion(q).add(new THREE.Vector3(...mount.position));
  return new THREE.Matrix4().compose(pos, q, new THREE.Vector3(length, STRIP, STRIP));
}

/**
 * Concealed LED strips (unit-box instance matrices): feature-wall coves, the
 * lounge soffit reveal and the lit display niches in the cinema.
 */
export function buildCoveStrips() {
  const out = [];
  const f = MUSEUM.featureWall;
  const fMount = wallMount('southAtrium', 0, -1, MUSEUM.reveal.height + f.h / 2, 0);
  [f.h / 2 - 0.02, -f.h / 2 + 0.02].forEach((y) => out.push(wallStrip(fMount, 0, y, f.standoff * 0.5, f.w - 0.1)));

  const s = MUSEUM.loungeSoffit;
  const y = MUSEUM.zones.lounge.h - s.drop * 0.5;
  const id = new THREE.Quaternion();
  const w = s.x[1] - s.x[0];
  const d = s.z[1] - s.z[0];
  const cx = (s.x[0] + s.x[1]) / 2;
  const cz = (s.z[0] + s.z[1]) / 2;
  out.push(new THREE.Matrix4().compose(new THREE.Vector3(cx, y, s.z[0] - 0.04), id, new THREE.Vector3(w, STRIP, STRIP)));
  out.push(new THREE.Matrix4().compose(new THREE.Vector3(cx, y, s.z[1] + 0.04), id, new THREE.Vector3(w, STRIP, STRIP)));
  out.push(new THREE.Matrix4().compose(new THREE.Vector3(s.x[0] - 0.04, y, cz), id, new THREE.Vector3(STRIP, STRIP, d)));
  out.push(new THREE.Matrix4().compose(new THREE.Vector3(s.x[1] + 0.04, y, cz), id, new THREE.Vector3(STRIP, STRIP, d)));

  FURNITURE.niches.forEach((n) => {
    const mount = wallMount(n.wall, n.along, n.side, n.y, 0);
    out.push(wallStrip(mount, 0, n.h / 2 - 0.03, n.d * 0.6, n.w - 0.08));
  });
  return out;
}
