import * as THREE from 'three';

const corner = new THREE.Vector3();

/**
 * Fits a DirectionalLight's orthographic shadow camera tightly around an AABB
 * (in light space) so shadow texels are spent only on the villa, not empty sky.
 */
export function fitDirectionalShadow(light, boxMin, boxMax, margin = 0.25) {
  const cam = light.shadow.camera;
  light.updateMatrixWorld();
  light.target.updateMatrixWorld();
  cam.position.setFromMatrixPosition(light.matrixWorld);
  cam.lookAt(new THREE.Vector3().setFromMatrixPosition(light.target.matrixWorld));
  cam.updateMatrixWorld();

  const min = new THREE.Vector3(Infinity, Infinity, Infinity);
  const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
  for (let i = 0; i < 8; i += 1) {
    corner.set(i & 1 ? boxMax[0] : boxMin[0], i & 2 ? boxMax[1] : boxMin[1], i & 4 ? boxMax[2] : boxMin[2]);
    corner.applyMatrix4(cam.matrixWorldInverse);
    min.min(corner);
    max.max(corner);
  }
  cam.left = min.x - margin;
  cam.right = max.x + margin;
  cam.bottom = min.y - margin;
  cam.top = max.y + margin;
  cam.near = Math.max(0.1, -max.z - margin);
  cam.far = -min.z + margin;
  cam.updateProjectionMatrix();
}
