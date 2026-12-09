import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

const BASE_FORWARD = new THREE.Vector3(0, 0, 1);

export function getExhibitViewpoint(exhibit) {
  const { tour } = INTERACTION_CONFIG;
  const target = new THREE.Vector3(...exhibit.position);

  if (exhibit.kind === 'about') {
    const [ox, oy, oz] = tour.deskViewingOffset;
    const position = new THREE.Vector3(
      target.x + ox,
      target.y + oy,
      target.z + oz
    );
    return { position, target };
  }

  const euler = new THREE.Euler(
    exhibit.rotation[0],
    exhibit.rotation[1],
    exhibit.rotation[2],
    'XYZ'
  );
  const normal = BASE_FORWARD.clone().applyEuler(euler).normalize();

  const position = target
    .clone()
    .addScaledVector(normal, tour.wallViewingDistance);
  position.y += tour.wallCameraHeightOffset;

  return { position, target };
}
