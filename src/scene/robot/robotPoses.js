import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';

const { clamp, damp, randFloat } = THREE.MathUtils;
const H = ROBOT.hands;
const _hand = new THREE.Vector3();
const _pull = new THREE.Vector3();

export const createActor = () => ({
  bob: 0, talk: 0, happy: 0, think: 0, headYaw: 0, headPitch: 0,
  blinkIn: 2, blink: 0, glanceIn: 5, glance: 0, glanceYaw: 0,
  swing: 0, swingSpeed: 0, lastVx: 0, lastVz: 0,
});

/** Which of its hands is nearer to what it shows. */
const showingSide = (f, look) => ((look.x - f.x) * Math.cos(f.yaw) - (look.z - f.z) * Math.sin(f.yaw) > 0 ? -1 : 1);

/** Where a hand belongs in each mood. side: 1 = its right (+x is its left when it faces +z). */
function handTarget(mood, side, showing, t, out) {
  const right = side > 0;
  let pose = H.rest;
  if (mood === 'wave' && right) pose = H.raised;
  else if (mood === 'happy') pose = H.raised;
  else if (mood === 'think' && right) pose = H.chin;
  else if (mood === 'talk') pose = H.open;
  else if (mood === 'offer') pose = H.offer;
  else if (mood === 'throw' && right) pose = H.throwing;
  else if (mood === 'beckon' && right) pose = H.beckon;
  else if (mood === 'show' && side === showing) pose = H.show;
  out.set(-side * pose[0], pose[1], pose[2]);
  const phase = right ? 0 : 1.9;
  out.y += Math.sin(t * (mood === 'talk' ? 4.2 : 1.6) + phase) * H.sway * (mood === 'talk' ? 2.4 : 1);
  if (mood === 'talk') out.z += Math.sin(t * 3.1 + phase) * H.sway * 2;
  if (mood === 'wave' && right) out.x += Math.sin(t * H.waveSpeed) * 0.05;
  if (mood === 'beckon' && right) out.add(_pull.set(0, 0.09, -0.12).multiplyScalar(0.5 + 0.5 * Math.sin(t * H.beckonSpeed)));
  return out;
}

function updateEyes(a, mood, now, talkUntil, dt) {
  a.blinkIn -= dt;
  if (a.blinkIn < 0) a.blinkIn = randFloat(...ROBOT.blink.every);
  a.blink = a.blinkIn < ROBOT.blink.seconds ? Math.sin((a.blinkIn / ROBOT.blink.seconds) * Math.PI) : 0;
  a.talk = damp(a.talk, now < talkUntil ? 1 : 0, 10, dt);
  a.happy = damp(a.happy, mood === 'happy' || mood === 'wave' || mood === 'beckon' ? 1 : 0, 10, dt);
  a.think = damp(a.think, mood === 'think' ? 1 : 0, 8, dt);
}

/** The head follows the visitor's eyes, with a curious glance aside now and then. */
function updateHead(a, f, eye, mood, dt) {
  const { yawMax, pitchMax, lambda, glanceEvery, glanceSeconds, glanceYaw } = ROBOT.head;
  a.glanceIn -= dt;
  if (a.glanceIn < 0) {
    a.glanceIn = randFloat(...glanceEvery);
    a.glance = glanceSeconds;
    a.glanceYaw = randFloat(-glanceYaw, glanceYaw);
  }
  a.glance = Math.max(0, a.glance - dt);
  const dx = eye.x - f.x;
  const dz = eye.z - f.z;
  const headY = f.y + ROBOT.body.head.y * ROBOT.scale;
  const toward = Math.atan2(dx, dz) - f.yaw;
  const look = Math.atan2(Math.sin(toward), Math.cos(toward)) + (a.glance > 0 && mood === 'follow' ? a.glanceYaw : 0);
  const up = Math.atan2(eye.y - headY, Math.max(0.4, Math.hypot(dx, dz))) + (mood === 'think' ? 0.3 : 0);
  a.headYaw = damp(a.headYaw, clamp(look, -yawMax, yawMax), lambda, dt);
  a.headPitch = damp(a.headPitch, clamp(-up, -pitchMax, pitchMax), lambda, dt);
}

/** The fez tassel: a damped pendulum pushed by the robot's own acceleration. */
function updateTassel(a, f, dt) {
  const { stiffness, damping, drive, max } = ROBOT.tassel;
  const ax = (f.vx - a.lastVx) / Math.max(dt, 1e-3);
  const az = (f.vz - a.lastVz) / Math.max(dt, 1e-3);
  a.lastVx = f.vx;
  a.lastVz = f.vz;
  const push = -(ax * Math.sin(f.yaw) + az * Math.cos(f.yaw)) * drive - f.turn * drive;
  a.swingSpeed += (push - a.swing * stiffness - a.swingSpeed * damping) * dt;
  a.swing = clamp(a.swing + a.swingSpeed * dt, -max, max);
}

/**
 * Acts out `mood` on the robot's parts (refs of RobotBody). `eye` = visitor's eye
 * position; `look` = what it shows ('show'); `still` = reduced motion: no bobbing, sway or lean.
 */
export function updatePose(a, f, parts, { mood, look, eye, time, now, talkUntil, still, dt }) {
  const t = still ? 0 : time;
  updateEyes(a, mood, now, talkUntil, dt);
  updateHead(a, f, eye, mood, dt);
  if (!still) updateTassel(a, f, dt);

  const { perSpeed, max, bank, lambda } = ROBOT.lean;
  const forward = f.vx * Math.sin(f.yaw) + f.vz * Math.cos(f.yaw);
  parts.lean.rotation.x = still ? 0 : damp(parts.lean.rotation.x, clamp(forward * perSpeed, -max, max), lambda, dt);
  parts.lean.rotation.z = still ? 0 : damp(parts.lean.rotation.z, clamp(-f.turn * bank, -max, max), lambda, dt);
  parts.lean.position.y = Math.sin(t * ROBOT.hover.bobSpeed) * ROBOT.hover.bob;
  parts.head.rotation.set(a.headPitch, a.headYaw, a.think * 0.14);
  parts.tassel.rotation.x = a.swing;

  const showing = look ? showingSide(f, look) : 0;
  [parts.right, parts.left].forEach((hand, i) => {
    const side = i === 0 ? 1 : -1;
    handTarget(mood, side, showing, t, _hand);
    const k = 1 - Math.exp(-H.lambda * dt);
    hand.position.lerp(_hand, k);
    const waving = mood === 'wave' && side > 0 ? Math.sin(t * H.waveSpeed) * H.waveAngle : 0;
    hand.rotation.z = damp(hand.rotation.z, waving, H.lambda * 2, dt);
  });
}
