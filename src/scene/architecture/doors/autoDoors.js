import { DOORS_CONFIG } from '@/config/doors.config';

/** Per-door runtime state: `t` = linear glide progress (0 closed → 1 open). */
export function createDoorStates(layout) {
  return layout.map(() => ({ open: false, t: 0 }));
}

export const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

const segDist = (px, pz, ax, az, bx, bz) => {
  const vx = bx - ax;
  const vz = bz - az;
  const len2 = vx * vx + vz * vz;
  const t = len2 > 1e-6 ? Math.min(1, Math.max(0, ((px - ax) * vx + (pz - az) * vz) / len2)) : 0;
  return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
};

/**
 * Proximity / look logic with hysteresis, then advances each glide.
 * `cam` = camera world position, `dir` = camera forward, `ahead` = a point
 * ~3 m ahead along the walk or guided-tour glide (the swept segment cam→ahead
 * counts as "near", so doors open before the camera reaches them).
 * `guide` = the robot while it leads the way ({ x, z }), or null: doors open for it as well.
 * Calls `onToggle(index, open)` on each decision; returns true while a leaf moves.
 */
export function updateDoors(states, layout, cam, dir, ahead, guide, dt, onToggle) {
  const { openRadius, lookRadius, lookDot, closeRadius, glideSeconds } = DOORS_CONFIG;
  const fl = Math.hypot(dir.x, dir.z) || 1;
  let moving = false;

  layout.forEach((door, i) => {
    const s = states[i];
    const dx = door.center.x - cam.x;
    const dz = door.center.z - cam.z;
    const mine = segDist(door.center.x, door.center.z, cam.x, cam.z, ahead.x, ahead.z);
    const dist = guide ? Math.min(mine, Math.hypot(door.center.x - guide.x, door.center.z - guide.z)) : mine;
    const camDist = Math.hypot(dx, dz);
    const facing = camDist > 1e-3 ? (dx * dir.x + dz * dir.z) / (camDist * fl) : 1;

    let want = s.open;
    if (!s.open && (dist < openRadius || (camDist < lookRadius && facing > lookDot))) want = true;
    if (s.open && dist > closeRadius) want = false;
    if (want !== s.open) {
      s.open = want;
      onToggle?.(i, want);
    }

    const target = s.open ? 1 : 0;
    if (s.t !== target) {
      const step = dt / glideSeconds;
      s.t = target > s.t ? Math.min(1, s.t + step) : Math.max(0, s.t - step);
      moving = true;
    }
  });
  return moving;
}
