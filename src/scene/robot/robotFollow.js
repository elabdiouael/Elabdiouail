import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { clearFlight, isFree, surfaceUnder } from '@/lib/robot/robotNav';

const { damp, lerp } = THREE.MathUtils;
const F = ROBOT.follow;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const dampAngle = (a, b, lambda, dt) => a + wrap(b - a) * (1 - Math.exp(-lambda * dt));

export function createFollower() {
  return {
    x: 0, z: 0, y: ROBOT.hover.height, yaw: 0, vx: 0, vz: 0, turn: 0, floor: 0,
    goal: null, from: { x: 0, z: 0 }, talking: false, led: false, lost: 0, trail: [],
    /** 1 = here, 0 = blinked away. */
    presence: 0, placed: false,
  };
}

/** First free place from the preference list, seen from the visitor's position and heading. */
function pickSpot(v, talking) {
  const list = talking ? F.talkSpots : F.spots;
  const spots = list.map(([angle, r]) => {
    const a = v.yaw - angle;
    return { x: v.x - Math.sin(a) * r, z: v.z - Math.cos(a) * r };
  });
  // Seated or against a wall the visitor's own spot may not count as open floor: then only the place itself must be free.
  return spots.find((s) => isFree(s.x, s.z) && clearFlight(v.x, v.z, s.x, s.z)) || (isFree(v.x, v.z) ? null : spots.find((s) => isFree(s.x, s.z)));
}

/** Should it look for a new place, or stay where it is while the visitor looks around? */
function needsSpot(f, v, talking, dt) {
  const dx = f.x - v.x;
  const dz = f.z - v.z;
  const off = Math.abs(wrap(Math.atan2(-dx, -dz) - v.yaw));
  f.lost = off > F.lostAngle ? f.lost + dt : 0;
  const moved = Math.hypot(v.x - f.from.x, v.z - f.from.z) > F.leash;
  return !f.goal || talking !== f.talking || moved || (!talking && f.lost > F.lostSeconds);
}

/** The point to fly to now: the goal, or the visitor's own footsteps when a wall is in the way. */
function waypoint(f) {
  if (clearFlight(f.x, f.z, f.goal.x, f.goal.z)) return f.goal;
  for (let i = f.trail.length - 1; i >= 0; i -= 1) {
    if (clearFlight(f.x, f.z, f.trail[i].x, f.trail[i].z)) return f.trail[i];
  }
  return null;
}

function place(f, at, v) {
  Object.assign(f, { x: at.x, z: at.z, vx: 0, vz: 0, yaw: Math.atan2(v.x - at.x, v.z - at.z), placed: true });
  f.floor = surfaceUnder(at.x, at.z).floor;
  f.y = f.floor + ROBOT.hover.height;
}

/** Advances the follower by a whole frame, in steps small enough to stay stable. `lead` = place to be instead, or null. */
export function updateFollower(f, v, talking, delta, lead = null) {
  if (f.led && !lead) f.goal = null; // back to a place beside the visitor
  f.led = Boolean(lead);
  const time = Math.min(delta, F.maxFrame);
  const steps = Math.ceil(time / F.maxStep);
  for (let i = 0; i < steps; i += 1) step(f, v, talking, time / steps, lead);
}

/**
 * One step of following (or leading). `v` = visitor { x, z, yaw }, `talking` = its
 * dialog is open. Keeps a place beside the gaze, trails through doorways along the visitor's
 * footsteps, lifts over furniture and blinks across after a teleport.
 */
function step(f, v, talking, dt, lead) {
  const last = f.trail[f.trail.length - 1];
  const moved = last ? Math.hypot(v.x - last.x, v.z - last.z) : Infinity;
  if (moved > F.trailStep) {
    if (moved > F.jump) f.trail.length = 0; // a teleport: nobody walked from there to here
    f.trail.push({ x: v.x, z: v.z });
    if (f.trail.length > F.trailLength) f.trail.shift();
  }
  if (lead) f.goal = { x: lead.x, z: lead.z };
  else if (needsSpot(f, v, talking, dt)) {
    f.goal = pickSpot(v, talking) || f.goal || { x: v.x, z: v.z };
    Object.assign(f, { from: { x: v.x, z: v.z }, talking, lost: 0 });
  }

  const target = waypoint(f);
  const away = !target || Math.hypot(v.x - f.x, v.z - f.z) > (lead ? ROBOT.guide.blinkDistance : F.blinkDistance);
  if (!f.placed) place(f, f.goal, v);
  f.presence = THREE.MathUtils.clamp(f.presence + ((away ? -1 : 1) * dt) / F.blinkSeconds, 0, 1);
  if (away) {
    if (f.presence === 0) {
      f.trail.length = 0;
      place(f, f.goal, v);
    }
    return;
  }

  const dx = target.x - f.x;
  const dz = target.z - f.z;
  const dist = Math.hypot(dx, dz);
  const speed = Math.min(F.maxSpeed, (target === f.goal ? dist : dist + 1) * F.gain) / Math.max(dist, 1e-4);
  f.vx = damp(f.vx, dx * speed, F.accelLambda, dt);
  f.vz = damp(f.vz, dz * speed, F.accelLambda, dt);
  let x = f.x + f.vx * dt;
  let z = f.z + f.vz * dt;
  // Personal space: slide around the visitor instead of through the camera.
  const gap = Math.hypot(x - v.x, z - v.z);
  if (gap < F.personalSpace) {
    const push = F.personalSpace / Math.max(gap, 1e-3);
    x = lerp(x, v.x + (x - v.x) * push, 0.3);
    z = lerp(z, v.z + (z - v.z) * push, 0.3);
  }
  f.x = x;
  f.z = z;

  const moving = Math.hypot(f.vx, f.vz);
  const facing = moving > F.travelSpeed && !talking ? Math.atan2(f.vx, f.vz) : Math.atan2(v.x - f.x, v.z - f.z);
  const before = f.yaw;
  f.yaw = dampAngle(f.yaw, facing, F.turnLambda, dt);
  f.turn = wrap(f.yaw - before) / Math.max(dt, 1e-3);

  const { floor, top } = surfaceUnder(f.x, f.z);
  const { height, talkLift, liftLambda, overFurniture } = ROBOT.hover;
  const rise = Math.max(height + (talking ? talkLift : 0), top - floor + (top > floor ? overFurniture : 0));
  f.floor = damp(f.floor, floor, liftLambda * 2, dt);
  f.y = damp(f.y, floor + rise, liftLambda, dt);
}
