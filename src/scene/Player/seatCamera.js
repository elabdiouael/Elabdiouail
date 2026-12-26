import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { getSeat, seatSight } from '@/scene/interactions/seatRegistry';
import { emitVisitorEvent } from '@/lib/visitorEvents';
import { useVisitorStore } from '@/store/useVisitorStore';

const { clamp, lerp } = THREE.MathUtils;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createSeatRig() {
  return { stage: null, t: 0, from: new THREE.Vector3(), fromYaw: 0, fromPitch: 0, toYaw: 0, toPitch: 0, facing: 0, roll: 0, breath: 0 };
}

/** Yaw / pitch from the seat to what there is to see from it. */
function aimOf(seat) {
  const sight = seatSight(seat);
  if (!sight) return { yaw: seat.facingYaw, pitch: seat.glance ?? 0 };
  const [dx, dy, dz] = sight.map((c, i) => c - seat.point[i]);
  return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) };
}

/** A seat that flies takes the visitor's gaze round with it, and their body along on the floor below. */
function carryAlong(rig, seat, look, bodyRef) {
  const turned = wrap(seat.facingYaw - rig.facing);
  look.yaw.current += turned;
  look.targetYaw.current += turned;
  rig.facing = seat.facingYaw;
  rig.roll = seat.roll;
  const [x, y, z] = seat.exit;
  bodyRef.current?.setTranslation({ x, y: y + PLAYER_CONFIG.standingBodyY, z });
}

/**
 * Sit / seated / stand choreography. Writes camera position and the look refs
 * (look = { yaw, pitch, targetYaw, targetPitch } refs). Returns true while it
 * owns the camera.
 */
export function updateSeatCamera(rig, { camera, look, bodyRef, delta }) {
  const visitor = useVisitorStore.getState();
  const seat = getSeat(visitor.seatId);
  const stage = visitor.seatStage;
  if (!seat || !stage) {
    rig.stage = null;
    rig.roll = 0;
    return false;
  }
  const cfg = VISITOR_CONFIG.seat;

  if (rig.stage !== stage) {
    rig.stage = stage;
    rig.t = 0;
    rig.facing = seat.facingYaw;
    rig.roll = 0;
    rig.from.copy(camera.position);
    rig.fromYaw = look.yaw.current;
    rig.fromPitch = look.pitch.current;
    const aim = aimOf(seat);
    rig.toYaw = stage === 'sitting' ? aim.yaw : rig.fromYaw;
    rig.toPitch = stage === 'sitting' ? aim.pitch : 0;
    if (stage !== 'seated') emitVisitorEvent(stage === 'sitting' ? 'sit' : 'stand', { seat });
  }

  if (stage === 'sitting' || stage === 'standing') {
    const sitting = stage === 'sitting';
    rig.t = Math.min(1, rig.t + delta / (sitting ? cfg.sitSeconds : cfg.standSeconds));
    const e = ease(rig.t);
    const tx = sitting ? seat.point[0] : seat.exit[0];
    const tz = sitting ? seat.point[2] : seat.exit[2];
    const ty = sitting ? seat.point[1] : seat.exit[1] + VISITOR_CONFIG.eye.stand;
    const settle = sitting ? -cfg.settleDip * Math.sin(Math.PI * clamp((rig.t - 0.7) / 0.3, 0, 1)) : 0;
    camera.position.set(lerp(rig.from.x, tx, e), lerp(rig.from.y, ty, e) + settle, lerp(rig.from.z, tz, e));
    const yaw = rig.fromYaw + wrap(rig.toYaw - rig.fromYaw) * e;
    const pitch = lerp(rig.fromPitch, rig.toPitch, e);
    look.yaw.current = look.targetYaw.current = yaw;
    look.pitch.current = look.targetPitch.current = pitch;
    if (rig.t >= 1) {
      if (sitting) visitor.finishSit();
      else {
        bodyRef.current?.setTranslation({ x: seat.exit[0], y: seat.exit[1] + PLAYER_CONFIG.standingBodyY, z: seat.exit[2] });
        bodyRef.current?.setLinvel({ x: 0, y: 0, z: 0 });
        visitor.finishStand();
      }
    }
    return true;
  }

  if (seat.moving) carryAlong(rig, seat, look, bodyRef);
  // Seated: clamped head turning and breathing.
  const { yawLimit, pitchMin, pitchMax } = seat.look ?? cfg;
  const rel = clamp(wrap(look.targetYaw.current - seat.facingYaw), -yawLimit, yawLimit);
  look.targetYaw.current = seat.facingYaw + rel;
  look.targetPitch.current = clamp(look.targetPitch.current, pitchMin, pitchMax);
  // Keep the damped yaw on the same branch as its target (no 2π spins).
  look.yaw.current = look.targetYaw.current - wrap(look.targetYaw.current - look.yaw.current);

  rig.breath += delta;
  const b = cfg.breathing;
  camera.position.set(seat.point[0], seat.point[1] + Math.sin((rig.breath * Math.PI * 2) / b.period) * b.amplitude, seat.point[2]);
  return true;
}
