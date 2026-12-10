import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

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

const texId = (t) => (t ? t.uuid : '-');

/**
 * Visual signature of a material: two JSX-declared materials with the same
 * type, colours, PBR values and maps render identically, so their meshes can
 * share ONE draw call even though they are different material objects.
 */
export function materialSignature(m) {
  return [
    m.type,
    m.color?.getHexString(),
    m.emissive?.getHexString(),
    m.emissiveIntensity,
    m.roughness,
    m.metalness,
    m.opacity,
    m.transparent,
    m.side,
    m.toneMapped,
    m.envMapIntensity,
    m.clearcoat,
    m.sheen,
    texId(m.map),
    texId(m.normalMap),
    texId(m.roughnessMap),
    texId(m.aoMap),
    texId(m.emissiveMap),
    texId(m.alphaMap),
    m.customProgramCacheKey?.(),
  ].join('|');
}

/** A mesh may be merged only when nothing reads or moves it individually. */
function mergeable(o) {
  return (
    o.isMesh &&
    !o.isInstancedMesh &&
    !o.isSkinnedMesh &&
    !Array.isArray(o.material) &&
    !o.name && // named meshes are bake-registry / focus targets
    !o.userData.noMerge &&
    !o.userData.focusId &&
    o.visible &&
    !o.material.userData?.noMerge
  );
}

/**
 * Static batching for a hand-built (JSX) group: every mergeable descendant is
 * baked into the group's space and meshes with the same material signature
 * and shadow flags become one mesh. The originals are hidden (React still owns
 * them). Returns { meshes, restore } — `restore` undoes it for unmount.
 */
export function mergeStaticGroup(group, minParts = 2) {
  group.updateMatrixWorld(true);
  const toGroup = group.matrixWorld.clone().invert();
  const buckets = new Map();
  group.traverse((o) => {
    if (o === group || !mergeable(o)) return;
    let p = o.parent;
    while (p && p !== group) {
      if (!p.visible || p.userData.noMerge) return;
      p = p.parent;
    }
    const key = `${materialSignature(o.material)}|${o.castShadow}|${o.receiveShadow}|${o.renderOrder}`;
    const list = buckets.get(key) || [];
    list.push(o);
    buckets.set(key, list);
  });

  const meshes = [];
  const hidden = [];
  const m4 = new THREE.Matrix4();
  buckets.forEach((parts) => {
    if (parts.length < minParts) return;
    const geos = parts.map((o) => o.geometry.clone().applyMatrix4(m4.multiplyMatrices(toGroup, o.matrixWorld)));
    const merged = mergeGeometries(harmonize(geos), false);
    geos.forEach((g) => g !== merged && g.dispose());
    if (!merged) return;
    merged.computeBoundingSphere();
    const src = parts[0];
    const mesh = new THREE.Mesh(merged, src.material);
    mesh.castShadow = src.castShadow;
    mesh.receiveShadow = src.receiveShadow;
    mesh.renderOrder = src.renderOrder;
    mesh.raycast = () => null;
    mesh.userData.staticMerged = true;
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
    meshes.push(mesh);
    parts.forEach((o) => {
      o.visible = false;
      hidden.push(o);
    });
  });

  const restore = () => {
    meshes.forEach((m) => {
      group.remove(m);
      m.geometry.dispose();
    });
    hidden.forEach((o) => (o.visible = true));
  };
  return { meshes, restore };
}
