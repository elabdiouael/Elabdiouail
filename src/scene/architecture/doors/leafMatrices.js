import * as THREE from 'three';
import { easeInOutCubic } from './autoDoors';
import { leafOffset, leafParts } from './doorLayout';

const _part = new THREE.Matrix4();
const _leaf = new THREE.Matrix4();
const _out = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();
const ONE = new THREE.Vector3(1, 1, 1);

export const LEAF_DIRS = [-1, 1];

/** Instance count per part kind across all leaves. */
export function leafPartCounts(leaves) {
  const counts = {};
  leaves.forEach((leaf) => Object.entries(leaf.parts).forEach(([k, list]) => { counts[k] = (counts[k] || 0) + list.length; }));
  return counts;
}

/** Precomputed leaf-local parts for every leaf (door-major, left then right). */
export function buildLeaves(layout) {
  return layout.flatMap((door, di) => LEAF_DIRS.map((dir) => ({ di, dir, door, parts: leafParts(door, dir) })));
}

/** Leaf origin in door-local space for the eased progress of its door. */
export function leafLocal(leaf, t) {
  return _v.set(leafOffset(leaf.door, leaf.dir, easeInOutCubic(t)), 0, leaf.door.zLeaf);
}

/** Writes every leaf part into the instanced meshes keyed like `leafParts` (metal, glass, band, ...). */
export function writeLeafMatrices(meshes, leaves, states) {
  const idx = Object.fromEntries(Object.keys(meshes).map((k) => [k, 0]));
  leaves.forEach((leaf) => {
    _leaf.compose(leafLocal(leaf, states[leaf.di].t), _q, ONE).premultiply(leaf.door.matrix);
    Object.keys(idx).forEach((key) => {
      const mesh = meshes[key];
      leaf.parts[key].forEach((p) => {
        _part.compose(_v.set(...p.pos), _q, _s.set(...p.size));
        _out.multiplyMatrices(_leaf, _part);
        mesh?.setMatrixAt(idx[key]++, _out);
      });
    });
  });
  Object.values(meshes).forEach((m) => {
    if (!m) return;
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  });
}

/** World-space translation of a leaf's collider center. */
export function leafColliderPosition(leaf, t, out) {
  leafLocal(leaf, t);
  _v.y = leaf.door.leafH / 2;
  return out.copy(_v).applyMatrix4(leaf.door.matrix);
}
