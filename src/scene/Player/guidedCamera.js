import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import { GUIDED_PHASES as GUIDED, guidedExhibit, setInspectOrigin } from '@/lib/guidedTarget';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';
import { openSpot } from '@/lib/robot/planWalk';
import { clampWalkableXZ, floorHeightAt } from '@/lib/walkableArea';
import { zoneAt } from '@/scene/visibility/zoneGraph';

const { damp } = THREE.MathUtils;

/** Phase hand-offs between free walking and the guided tour / inspect glides. */
export function handlePhaseChange(prev, phase, { camera, bodyRef, look, s }) {
  if (GUIDED.has(phase) && !GUIDED.has(prev)) {
    releaseGalleryPointerLock();
    setInspectOrigin(phase === 'inspect' ? zoneAt(camera.position.x, camera.position.z) : null);
    s.v.set(0, 0, -1).applyQuaternion(camera.quaternion);
    s.lookAt.copy(camera.position).addScaledVector(s.v, 3.5);
  } else if (GUIDED.has(prev) && (phase === 'explore' || phase === 'robot')) {
    // Hand control back: drop the body where the camera is (beside a bench, not on it), keep its heading.
    const [cx, cz] = clampWalkableXZ(camera.position.x, camera.position.z);
    const { x, z } = openSpot({ x: cx, z: cz });
    bodyRef.current?.setTranslation({ x, y: floorHeightAt(x, z) + PLAYER_CONFIG.standingBodyY, z });
    bodyRef.current?.setLinvel({ x: 0, y: 0, z: 0 });
    s.euler.setFromQuaternion(camera.quaternion, 'YXZ');
    look.yaw.current = look.targetYaw.current = s.euler.y;
    look.pitch.current = look.targetPitch.current = THREE.MathUtils.clamp(s.euler.x, PLAYER_CONFIG.minPitch, PLAYER_CONFIG.maxPitch);
  }
}

/** Glides the camera to the current tour / inspect exhibit. Returns false when there is none. */
export function updateGuidedCamera(store, { camera, delta, instant, s }) {
  const exhibit = guidedExhibit(store);
  if (!exhibit) return false;
  const { position, target } = getExhibitViewpoint(exhibit);
  const { positionDampLambda: pl, targetDampLambda: tl } = INTERACTION_CONFIG.tour;
  if (instant) {
    camera.position.copy(position);
    s.lookAt.copy(target);
  } else {
    camera.position.set(damp(camera.position.x, position.x, pl, delta), damp(camera.position.y, position.y, pl, delta), damp(camera.position.z, position.z, pl, delta));
    s.lookAt.set(damp(s.lookAt.x, target.x, tl, delta), damp(s.lookAt.y, target.y, tl, delta), damp(s.lookAt.z, target.z, tl, delta));
  }
  camera.lookAt(s.lookAt);
  return true;
}

export { GUIDED };
