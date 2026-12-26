import { CARPET } from '@/config/carpet.config';
import { ROBOT } from '@/config/robot.config';
import { onCarpet } from '@/lib/carpet/carpetPose';

const { place, hop, turn } = CARPET.pilot;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const spot = [0, 0, 0];

/** Starts a flight: from where the robot is now, it hops onto the carpet. */
export const createPilot = (f) => ({ t: 0, x: f.x, y: f.y, z: f.z, yaw: f.yaw });

/** Zelli at the front corner of the carpet, half turned to the visitor. Moves the follower `f` of robotFollow.js. */
export function steerCarpet(pilot, f, pose, dt) {
  pilot.t = Math.min(1, pilot.t + dt / hop);
  const k = pilot.t * pilot.t * (3 - 2 * pilot.t);
  onCarpet(place, spot);
  const up = Math.sin(k * Math.PI) * ROBOT.hover.height;
  f.x = pilot.x + (spot[0] - pilot.x) * k;
  f.y = pilot.y + (spot[1] - pilot.y) * k + up;
  f.z = pilot.z + (spot[2] - pilot.z) * k;
  const before = f.yaw;
  f.yaw = pilot.yaw + wrap(pose.yaw - turn - pilot.yaw) * k;
  f.turn = wrap(f.yaw - before) / Math.max(dt, 1e-3);
  // Once it is over, it follows from here as if it had just flown over.
  Object.assign(f, { floor: pose.floor, vx: 0, vz: 0, goal: null, presence: 1, placed: true });
  f.trail.length = 0;
}
