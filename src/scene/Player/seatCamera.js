import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { CINEMA_PROJECTS, getSeat } from '@/scene/interactions/seatRegistry';
import { emitVisitorEvent } from '@/lib/visitorEvents';
import { useVisitorStore } from '@/store/useVisitorStore';

const { clamp, damp, lerp } = THREE.MathUtils;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createSeatRig() {
  return { stage: null, t: 0, from: new THREE.Vector3(), fromYaw: 0, fromPitch: 0, toYaw: 0, toPitch: 0, breath: 0, glide: null, cinemaIndex: -1 };
}

/** Yaw / pitch that look from the seat at a project screen. */
function lookAtProject(seat, index) {
  const p = CINEMA_PROJECTS[index]?.position;
  if (!p) return { yaw: seat.facingYaw, pitch: 0 };
  const dx = p[0] - seat.point[0];
  const dz = p[2] - seat.point[2];
  return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(p[1] - seat.point[1], Math.hypot(dx, dz)) };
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
    return false;
  }
  const cfg = VISITOR_CONFIG.seat;
  const cinema = seat.context === 'cinema';

  if (rig.stage !== stage) {
    rig.stage = stage;
    rig.t = 0;
    rig.from.copy(camera.position);
    rig.fromYaw = look.yaw.current;
    rig.fromPitch = look.pitch.current;
    const aim = cinema ? lookAtProject(seat, visitor.cinemaIndex) : { yaw: seat.facingYaw, pitch: 0 };
    rig.toYaw = stage === 'sitting' ? aim.yaw : rig.fromYaw;
    rig.toPitch = stage === 'sitting' ? aim.pitch : 0;
    rig.cinemaIndex = visitor.cinemaIndex;
    if (stage !== 'seated') emitVisitorEvent(stage === 'sitting' ? 'sit' : 'stand', { seat });
  }

  if (stage === 'sitting' || stage === 'standing') {
    const sitting = stage === 'sitting';
    rig.t = Math.min(1, rig.t + delta / (sitting ? cfg.sitSeconds : cfg.standSeconds));
    const e = ease(rig.t);
    const tx = sitting ? seat.point[0] : seat.exit[0];
    const tz = sitting ? seat.point[2] : seat.exit[1];
    const ty = sitting ? seat.point[1] : VISITOR_CONFIG.eye.stand;
    const settle = sitting ? -cfg.settleDip * Math.sin(Math.PI * clamp((rig.t - 0.7) / 0.3, 0, 1)) : 0;
    camera.position.set(lerp(rig.from.x, tx, e), lerp(rig.from.y, ty, e) + settle, lerp(rig.from.z, tz, e));
    const yaw = rig.fromYaw + wrap(rig.toYaw - rig.fromYaw) * e;
    const pitch = lerp(rig.fromPitch, rig.toPitch, e);
    look.yaw.current = look.targetYaw.current = yaw;
    look.pitch.current = look.targetPitch.current = pitch;
    if (rig.t >= 1) {
      if (sitting) visitor.finishSit();
      else {
        bodyRef.current?.setTranslation({ x: seat.exit[0], y: PLAYER_CONFIG.standingBodyY, z: seat.exit[1] }, true);
        bodyRef.current?.setLinvel({ x: 0, y: 0, z: 0 }, true);
        visitor.finishStand();
      }
    }
    return true;
  }

  // Seated: clamped head turning, breathing, cinema project glides.
  if (cinema && visitor.cinemaIndex !== rig.cinemaIndex) {
    rig.cinemaIndex = visitor.cinemaIndex;
    rig.glide = lookAtProject(seat, visitor.cinemaIndex);
  }
  if (rig.glide) {
    const l = VISITOR_CONFIG.cinemaMood.lookLambda;
    look.targetYaw.current += wrap(rig.glide.yaw - look.targetYaw.current) * (1 - Math.exp(-l * delta));
    look.targetPitch.current = damp(look.targetPitch.current, rig.glide.pitch, l, delta);
    if (Math.abs(wrap(rig.glide.yaw - look.targetYaw.current)) < 0.004) rig.glide = null;
  }
  const rel = clamp(wrap(look.targetYaw.current - seat.facingYaw), -cfg.yawLimit, cfg.yawLimit);
  look.targetYaw.current = seat.facingYaw + rel;
  look.targetPitch.current = clamp(look.targetPitch.current, cfg.pitchMin, cfg.pitchMax);
  // Keep the damped yaw on the same branch as its target (no 2π spins).
  look.yaw.current = look.targetYaw.current - wrap(look.targetYaw.current - look.yaw.current);

  rig.breath += delta;
  const b = cfg.breathing;
  camera.position.set(seat.point[0], seat.point[1] + Math.sin((rig.breath * Math.PI * 2) / b.period) * b.amplitude, seat.point[2]);
  return true;
}
