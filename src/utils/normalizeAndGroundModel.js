import * as THREE from 'three';

const box = new THREE.Box3();
const size = new THREE.Vector3();
const center = new THREE.Vector3();

/**
 * Scales `model` so its height equals `targetHeightMeters`, centers it on X/Z
 * and rests its lowest point exactly on `surfaceY` (parent-local space).
 * Enables shadows (not on foliage), freezes mesh matrices and calibrates env reflections.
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
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    // Dense alpha-cut foliage never casts into the baked sun shadow map (cost + acne).
    const foliage = /leaf|leaves|foliage/i.test(child.name) || mats.some((m) => m && (m.alphaTest > 0 || m.transparent));
    child.castShadow = castShadow && !foliage;
    child.receiveShadow = receiveShadow;
    child.matrixAutoUpdate = false;
    child.updateMatrix();
    mats.forEach((mat) => {
      if (!mat) return;
      mat.alphaToCoverage = mat.alphaTest > 0; // smooth leaf edges wherever there is antialiasing
      if ('envMapIntensity' in mat) mat.envMapIntensity = envMapIntensity;
      ['map', 'normalMap', 'roughnessMap'].forEach((key) => {
        if (mat[key]) mat[key].anisotropy = anisotropy;
      });
    });
  });
  return model;
}
