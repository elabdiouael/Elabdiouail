import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PROJECT_EXHIBITS } from '@/data/exhibits';
import { wallMount } from '@/data/placements';

/**
 * World matrices for every oak slat: vertical acoustic panels behind the
 * `slats: true` project screens, the backlit atrium feature wall and the
 * floating lounge ceiling soffit, plus plinth backdrops and the lounge vignette panel.
 */
export function buildSlatMatrices() {
  const matrices = [];
  const q = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const local = new THREE.Vector3();
  const { slats } = SCENE_CONFIG.station;

  PROJECT_EXHIBITS.filter((p) => p.slats).forEach((p) => {
    euler.set(0, p.rotation[1], 0);
    q.setFromEuler(euler);
    const pitch = slats.slat + slats.gap;
    const count = Math.floor(slats.w / pitch);
    // Exhibit origin lies on the wall face; the panel stands off it slightly.
    const zBack = slats.standoff + slats.depth / 2;
    const yMid = slats.h / 2 + MUSEUM.reveal.height - SCENE_CONFIG.station.centerY;
    for (let i = 0; i < count; i += 1) {
      local.set(-slats.w / 2 + pitch * (i + 0.5), yMid, zBack).applyQuaternion(q);
      const pos = new THREE.Vector3(p.position[0] + local.x, p.position[1] + local.y, p.position[2] + local.z);
      matrices.push(new THREE.Matrix4().compose(pos, q, new THREE.Vector3(slats.slat, slats.h, slats.depth)));
    }
  });

  const f = MUSEUM.featureWall;
  const mount = wallMount('southAtrium', 0, -1, MUSEUM.reveal.height + f.h / 2, f.standoff);
  q.setFromEuler(euler.set(0, mount.rotation[1], 0));
  const fPitch = f.slat + f.gap;
  const fCount = Math.floor(f.w / fPitch);
  for (let i = 0; i < fCount; i += 1) {
    local.set(-f.w / 2 + fPitch * (i + 0.5), 0, f.depth / 2).applyQuaternion(q);
    const pos = new THREE.Vector3(...mount.position).add(local);
    matrices.push(new THREE.Matrix4().compose(pos, q, new THREE.Vector3(f.slat, f.h, f.depth)));
  }

  // Free-standing wall accent panels: plinth backdrops + the lounge corner vignette.
  const panels = [...FURNITURE.plinths.map((p) => p.backdrop), FURNITURE.vignette.panel].filter(Boolean);
  panels.forEach((b) => {
    const mount = wallMount(b.wall, b.along, b.side, MUSEUM.reveal.height + b.h / 2, slats.standoff);
    q.setFromEuler(euler.set(0, mount.rotation[1], 0));
    const pitch = slats.slat + slats.gap;
    const count = Math.floor(b.w / pitch);
    for (let i = 0; i < count; i += 1) {
      local.set(-b.w / 2 + pitch * (i + 0.5), 0, slats.depth / 2).applyQuaternion(q);
      const pos = new THREE.Vector3(...mount.position).add(local);
      matrices.push(new THREE.Matrix4().compose(pos, q, new THREE.Vector3(slats.slat, b.h, slats.depth)));
    }
  });

  const s = MUSEUM.loungeSoffit;
  const y = MUSEUM.zones.lounge.h - s.drop - s.depth / 2;
  const pitch = s.slat + s.gap;
  const length = s.z[1] - s.z[0];
  const count = Math.floor((s.x[1] - s.x[0]) / pitch);
  const identity = new THREE.Quaternion();
  for (let i = 0; i < count; i += 1) {
    const pos = new THREE.Vector3(s.x[0] + pitch * (i + 0.5), y, (s.z[0] + s.z[1]) / 2);
    matrices.push(new THREE.Matrix4().compose(pos, identity, new THREE.Vector3(s.slat, s.depth, length)));
  }
  return matrices;
}

/** Dark acoustic felt panels behind the slatted project walls (gaps read as depth, not wall). */
export function buildFeltMatrices() {
  const { slats } = SCENE_CONFIG.station;
  const q = new THREE.Quaternion();
  const local = new THREE.Vector3();
  return PROJECT_EXHIBITS.filter((p) => p.slats).map((p) => {
    q.setFromEuler(new THREE.Euler(0, p.rotation[1], 0));
    const yMid = slats.h / 2 + MUSEUM.reveal.height - SCENE_CONFIG.station.centerY;
    local.set(0, yMid, slats.standoff / 2).applyQuaternion(q);
    const pos = new THREE.Vector3(p.position[0] + local.x, p.position[1] + local.y, p.position[2] + local.z);
    return new THREE.Matrix4().compose(pos, q, new THREE.Vector3(slats.w, slats.h, slats.standoff * 0.6));
  });
}
