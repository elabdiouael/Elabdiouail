import * as THREE from 'three';
import { DOORS_CONFIG } from '@/config/doors.config';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import { GUIDED_PHASES, guidedExhibit } from '@/lib/guidedTarget';

/**
 * Tracks where the camera is heading so doors can open ahead of it:
 * the guided-tour / inspect glide target, or the walking velocity.
 */
export function createDoorProbe() {
  const prev = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const v = new THREE.Vector3();
  let primed = false;

  /** Returns a point up to `lookAhead` meters ahead of the camera along its travel. */
  return function probe(cam, store, dt) {
    const { lookAhead } = DOORS_CONFIG;
    ahead.copy(cam);
    if (GUIDED_PHASES.has(store.phase)) {
      const exhibit = guidedExhibit(store);
      if (exhibit) {
        v.copy(getExhibitViewpoint(exhibit).position).sub(cam).setY(0);
        const dist = v.length();
        if (dist > 1e-3) ahead.addScaledVector(v, Math.min(lookAhead, dist) / dist);
      }
    } else if (primed && dt > 0) {
      v.copy(cam).sub(prev).setY(0);
      const speed = v.length() / dt;
      if (speed > 0.3) ahead.addScaledVector(v.normalize(), lookAhead);
    }
    prev.copy(cam);
    primed = true;
    return ahead;
  };
}
