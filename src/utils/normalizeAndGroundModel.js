import * as THREE from 'three';

const box = new THREE.Box3();
const size = new THREE.Vector3();
const center = new THREE.Vector3();

/**
 * Scales `model` so its height equals `targetHeightMeters`, centers it on X/Z
 * and rests its lowest point exactly on `surfaceY` (parent-local space).
 * Enables shadows and calibrates env reflections on every mesh.
 */
export function normalizeAndGroundModel(
  model,
  targetHeightMeters,
  surfaceY = 0,
  { envMapIntensity = 1, anisotropy = 8, castShadow = true, receiveShadow = true } = {}
) {
  model.position.set(0, 0, 0);
  model.scale.setScalar(1);
  model.updateMatrixWorld(true);

  box.setFromObject(model, true);
  box.getSize(size);
  const scale = size.y > 0 ? targetHeightMeters / size.y : 1;
  model.scale.setScalar(scale);
  model.updateMatrixWorld(true);

  box.setFromObject(model, true);
  box.getCenter(center);
  model.position.set(-center.x, surfaceY - box.min.y, -center.z);

  model.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = castShadow;
    child.receiveShadow = receiveShadow;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((mat) => {
      if (!mat) return;
      if ('envMapIntensity' in mat) mat.envMapIntensity = envMapIntensity;
      ['map', 'normalMap', 'roughnessMap'].forEach((key) => {
        if (mat[key]) mat[key].anisotropy = anisotropy;
      });
    });
  });
  return model;
}
