import { DOORS_CONFIG } from '@/config/doors.config';

/** Per-door runtime state: `t` = linear glide progress (0 closed → 1 open). */
export function createDoorStates(layout) {
  return layout.map(() => ({ open: false, t: 0 }));
}

export const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

/**
 * Proximity / look logic with hysteresis, then advances each glide.
 * `cam` = camera world position, `dir` = camera forward (world).
 * Calls `onToggle(index, open)` when a door decides to open or close and
 * returns true while any leaf is still moving.
 */
export function updateDoors(states, layout, cam, dir, dt, onToggle) {
  const { openRadius, lookRadius, lookDot, closeRadius, glideSeconds } = DOORS_CONFIG;
  const fl = Math.hypot(dir.x, dir.z) || 1;
  let moving = false;

  layout.forEach((door, i) => {
    const s = states[i];
    const dx = door.center.x - cam.x;
    const dz = door.center.z - cam.z;
    const dist = Math.hypot(dx, dz);
    const facing = dist > 1e-3 ? (dx * dir.x + dz * dir.z) / (dist * fl) : 1;

    let want = s.open;
    if (!s.open && (dist < openRadius || (dist < lookRadius && facing > lookDot))) want = true;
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
