import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { facingNormal } from '@/data/placements';

/**
 * Camera position (eye height) in front of an exhibit along its facing normal,
 * at the per-kind viewing distance, looking at the exhibit's focus point.
 */
export function getExhibitViewpoint(exhibit) {
  const { viewDistance, cameraHeight } = INTERACTION_CONFIG.tour;
  const target = new THREE.Vector3(...exhibit.position);
  const [nx, , nz] = facingNormal(exhibit.rotation || [0, 0, 0]);
  const distance = exhibit.viewDistance ?? viewDistance[exhibit.kind] ?? viewDistance.project;
  const position = new THREE.Vector3(target.x + nx * distance, cameraHeight, target.z + nz * distance);
  return { position, target };
}
