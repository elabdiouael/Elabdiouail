import { PLAYER_CONFIG } from '@/config/player.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';

/**
 * Pending teleport (Visitor Terminal rooms, 2D portfolio "Visit in 3D" deep
 * links), consumed by the CameraController once the visitor's body exists.
 */
let pending = null;

export function requestTeleport(name) {
  pending = PLAYER_CONFIG.teleports[name] || null;
}

/** Jump to a QA view preset of player.config. */
export function requestViewTeleport(name) {
  pending = PLAYER_CONFIG.viewPresets[name] || null;
}

/** Stand in front of an exhibit, facing it (yaw 0 looks toward -Z). */
export function requestExhibitTeleport(exhibitId) {
  const exhibit = getExhibitById(exhibitId);
  if (!exhibit) return false;
  const { position, target } = getExhibitViewpoint(exhibit);
  const dx = position.x - target.x;
  const dz = position.z - target.z;
  pending = {
    pos: [position.x, PLAYER_CONFIG.standingBodyY, position.z],
    yaw: Math.atan2(dx, dz),
    pitch: Math.atan2(target.y - position.y, Math.hypot(dx, dz)) * 0.5,
  };
  return true;
}

export function hasPendingTeleport() {
  return pending !== null;
}

export function consumeTeleport() {
  const t = pending;
  pending = null;
  return t;
}
