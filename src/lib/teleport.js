import { PLAYER_CONFIG } from '@/config/player.config';

/** Pending room teleport (set by the Visitor Terminal, consumed by the CameraController). */
let pending = null;

export function requestTeleport(name) {
  pending = PLAYER_CONFIG.teleports[name] || null;
}

export function consumeTeleport() {
  const t = pending;
  pending = null;
  return t;
}
