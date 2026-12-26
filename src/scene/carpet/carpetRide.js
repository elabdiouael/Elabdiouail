import * as THREE from 'three';
import { CARPET } from '@/config/carpet.config';
import { carpetPose as pose, onCarpet } from '@/lib/carpet/carpetPose';
import { FLIGHT_LENGTH, flightAt, HALTS, speedAt } from '@/lib/carpet/flight';
import { isFree } from '@/lib/robot/robotNav';
import { floorHeightAt } from '@/lib/walkableArea';
import { useGameStore } from '@/store/useGameStore';
import { useGuideStore } from '@/store/useGuideStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { carpetSeat } from './carpetSeat';

const { flight: F, dock, rider, homeSeconds, ripple } = CARPET;
const { clamp, damp } = THREE.MathUtils;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const place = new THREE.Vector3();

/** mode: 'dock' = waiting, 'ride' = flying, 'fold' = left on the way, on its way home. */
export const createRide = () => ({ mode: 'dock', s: 0, halt: 0, wait: 0, time: 0 });

/** Puts the carpet `s` meters into the flight. `dt` = 0 for a jump. */
function settle(s, dt) {
  const { yaw, climb } = flightAt(s, place);
  const turn = dt > 0 ? wrap(yaw - pose.yaw) / dt : 0;
  const bank = clamp(turn * F.bankPer, -F.bank, F.bank);
  Object.assign(pose, { x: place.x, y: place.y, z: place.z, yaw, s });
  pose.bank = dt > 0 ? damp(pose.bank, bank, F.lambda, dt) : 0;
  pose.climb = dt > 0 ? damp(pose.climb, climb * F.climb, F.lambda, dt) : 0;
  pose.floor = floorHeightAt(place.x, place.z);
}

/** Moves the seat with the carpet. The visitor gets off behind it at the dock, else on the open floor below. */
function moveSeat() {
  onCarpet(rider.eye, carpetSeat.point);
  carpetSeat.facingYaw = pose.yaw + Math.PI;
  carpetSeat.roll = pose.bank * rider.lean;
  if (pose.s === 0) {
    onCarpet([0, 0, -rider.exit], carpetSeat.exit);
    carpetSeat.exit[1] = floorHeightAt(carpetSeat.exit[0], carpetSeat.exit[2]);
    carpetSeat.center = [pose.x, pose.y, pose.z];
  } else if (isFree(pose.x, pose.z)) carpetSeat.exit = [pose.x, pose.floor, pose.z];
}

function land(r) {
  r.mode = 'dock';
  pose.speed = 0;
  settle(0, 0);
  moveSeat();
  useVisitorStore.getState().standUp();
}

/** Less motion: it stands still in one room after the other, with a cut in between. */
function halt(r, dt) {
  r.wait -= dt;
  if (r.wait > 0) return;
  r.wait = F.haltSeconds;
  if (r.halt >= HALTS.length) land(r);
  else settle(HALTS[r.halt], 0);
  r.halt += 1;
}

function fly(r, dt) {
  // It hovers while the visitor talks to Zelli.
  const wanted = useGameStore.getState().phase === 'explore' ? speedAt(pose.s) : 0;
  pose.speed += clamp(wanted - pose.speed, -F.gather * 2 * dt, F.gather * 1.5 * dt);
  const s = pose.s + pose.speed * dt;
  if (s >= FLIGHT_LENGTH) land(r);
  else settle(s, dt);
}

function begin(r) {
  Object.assign(r, { mode: 'ride', halt: 0, wait: 0 });
  pose.speed = 0;
  useGuideStore.getState().end(); // Zelli has the carpet to steer
}

/** Left on the way it folds up, and unfolds again at the dock. */
function fold(r, dt) {
  const before = r.time;
  r.time += dt;
  if (before < homeSeconds && r.time >= homeSeconds) settle(0, 0);
  pose.shown = clamp(Math.abs(r.time / homeSeconds - 1), 0, 1);
  if (r.time >= homeSeconds * 2) Object.assign(r, { mode: 'dock', time: 0 });
}

/** One frame of the carpet. Runs before the camera, which sits on it. */
export function updateRide(r, delta, clock, still) {
  const dt = Math.min(delta, 0.1);
  const { seatId, seatStage } = useVisitorStore.getState();
  const aboard = seatId === carpetSeat.id && seatStage === 'seated';
  if (r.mode === 'dock') {
    settle(0, 0);
    pose.speed = 0;
    pose.shown = 1;
    if (!still) pose.y += Math.sin(clock * dock.bobSpeed) * dock.bob;
    if (aboard) begin(r);
  }
  if (r.mode === 'ride' && !aboard) Object.assign(r, { mode: 'fold', time: 0 });
  if (r.mode === 'ride') (still ? halt : fly)(r, dt);
  if (r.mode === 'fold') fold(r, dt);
  pose.ridden = r.mode === 'ride';
  pose.wave = still ? 0 : damp(pose.wave, pose.ridden ? 1 : ripple.rest, 2, dt);
  // Once one gets up, the place to stand on must not move any more.
  if (seatId !== carpetSeat.id || seatStage !== 'standing') moveSeat();
}
