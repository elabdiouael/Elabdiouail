const TEXTURE_KEYS = [
  'map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap',
  'alphaMap', 'bumpMap', 'clearcoatNormalMap', 'sheenColorMap', 'transmissionMap',
];

export function disposeMaterial(material) {
  if (!material) return;
  TEXTURE_KEYS.forEach((key) => material[key]?.dispose?.());
  material.dispose();
}

/** Frees every geometry, material and texture below `root` (GPU resources). */
export function disposeObject3D(root) {
  if (!root) return;
  root.traverse((child) => {
    if (!child.isMesh && !child.isPoints && !child.isLine) return;
    child.geometry?.dispose();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach(disposeMaterial);
  });
}
