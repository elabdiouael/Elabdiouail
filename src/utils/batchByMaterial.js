import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const FOLIAGE = /leaf|leaves|foliage/i;

/** Keep only the attributes every geometry shares; unify indexed / non-indexed. */
function harmonize(geometries) {
  const common = Object.keys(geometries[0].attributes).filter((k) => geometries.every((g) => g.attributes[k]));
  const indexed = geometries.every((g) => g.index);
  return geometries.map((g) => {
    const out = indexed ? g : g.index ? g.toNonIndexed() : g;
    Object.keys(out.attributes).forEach((k) => !common.includes(k) && out.deleteAttribute(k));
    Object.keys(out.morphAttributes).forEach((k) => delete out.morphAttributes[k]);
    return out;
  });
}

/**
 * Static batching for a loaded model: every mesh is baked into `root` space and
 * meshes sharing a material are merged into ONE mesh (a 20-mesh book set becomes
 * 2 draw calls). Mesh names keep a foliage hint so shadow rules still apply.
 * Returns { root, geometries } — the caller owns (and disposes) the geometries.
 */
export function batchByMaterial(root) {
  root.updateMatrixWorld(true);
  const toRoot = root.matrixWorld.clone().invert();
  const groups = new Map();
  root.traverse((child) => {
    if (!child.isMesh || child.isSkinnedMesh || Array.isArray(child.material)) return;
    const geo = child.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(toRoot, child.matrixWorld));
    const list = groups.get(child.material) || [];
    list.push({ geo, name: child.name });
    groups.set(child.material, list);
  });

  const batched = new THREE.Group();
  batched.name = root.name;
  const geometries = [];
  groups.forEach((parts, material) => {
    const merged = parts.length === 1 ? parts[0].geo : mergeGeometries(harmonize(parts.map((p) => p.geo)), false);
    if (!merged) return;
    if (parts.length > 1) parts.forEach((p) => p.geo.dispose());
    const mesh = new THREE.Mesh(merged, material);
    const foliage = parts.some((p) => FOLIAGE.test(p.name));
    mesh.name = `${root.name}-${material.name || 'mat'}${foliage ? '-leaves' : ''}`;
    batched.add(mesh);
    geometries.push(merged);
  });
  return { root: batched, geometries };
}
