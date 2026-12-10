import * as THREE from 'three';
import { VISITOR_CONFIG } from '@/config/visitor.config';

/** Architectural lens (52°) that widens gently while sprinting. */
export function updateLens(camera, { delta, sprinting }) {
  const { fov, sprintFovBoost, lambda } = VISITOR_CONFIG.lens;
  const target = fov + (sprinting ? sprintFovBoost : 0);
  const next = THREE.MathUtils.damp(camera.fov, target, lambda, delta);
  if (Math.abs(next - camera.fov) > 1e-3) {
    camera.fov = next;
    camera.updateProjectionMatrix();
  }
}
