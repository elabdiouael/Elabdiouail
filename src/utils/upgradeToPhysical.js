import * as THREE from 'three';

/**
 * Physical copy of a glTF MeshStandardMaterial (maps, colors, factors kept) with
 * extra physical properties, e.g. a grazing clearcoat sheen on scanned leather.
 */
export function upgradeToPhysical(material, props) {
  if (!material?.isMeshStandardMaterial || material.isMeshPhysicalMaterial) return material;
  const physical = new THREE.MeshPhysicalMaterial();
  THREE.MeshStandardMaterial.prototype.copy.call(physical, material);
  Object.assign(physical, props);
  physical.name = material.name;
  return physical;
}
