'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { emitVisitorEvent } from '@/lib/visitorEvents';
import { consumeTeleport } from '@/lib/teleport';
import { readViewPreset } from '@/lib/viewPreset';
import { usePointerLookInput } from '@/scene/Player/usePointerLookInput';
import { aimAtRobot, createHandGaze, updateHandGaze } from '@/scene/robot/robotGaze';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { createArrival, startArrival, updateArrival } from './arrivalCamera';
import { GUIDED, handlePhaseChange, updateGuidedCamera } from './guidedCamera';
import { createHeadBob, updateHeadBob } from './headBob';
import { createSeatRig, updateSeatCamera } from './seatCamera';
import { updateLens } from './lens';

const { damp } = THREE.MathUtils;
const onStep = (intensity) => emitVisitorEvent('footstep', { intensity });

/**
 * First-person visitor camera: critically damped mouse look, stance-aware eye
 * height, figure-8 head motion with footstep events, sprint lens widening,
 * seat choreography, hand-in-hand walks, and glides for the guided tour / inspect mode.
 */
export function CameraController({ bodyRef }) {
  const getState = useThree((s) => s.get);
  const yawRef = useRef(PLAYER_CONFIG.initialYaw);
  const pitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const targetYawRef = useRef(PLAYER_CONFIG.initialYaw);
  const targetPitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const rig = useRef({ bob: createHeadBob(), seat: createSeatRig(), arrival: createArrival(), hand: createHandGaze(), eye: VISITOR_CONFIG.eye.stand, prevPhase: 'start' });
  const scratch = useRef({ euler: new THREE.Euler(0, 0, 0, 'YXZ'), lookAt: new THREE.Vector3(), v: new THREE.Vector3() });
  const reducedMotionRef = useReducedMotionRef();
  usePointerLookInput(targetYawRef, targetPitchRef);

  useEffect(() => {
    const { camera } = getState();
    const preset = readViewPreset();
    if (!preset) startArrival(rig.current.arrival, { pitch: pitchRef, targetPitch: targetPitchRef });
    const pos = preset ? preset.pos : PLAYER_CONFIG.spawnPosition;
    if (preset) {
      yawRef.current = targetYawRef.current = preset.yaw;
      pitchRef.current = targetPitchRef.current = preset.pitch;
      useGameStore.getState().enterExplore();
    }
    camera.position.set(pos[0], pos[1] - PLAYER_CONFIG.standingBodyY + VISITOR_CONFIG.eye.stand, pos[2]);
    scratch.current.euler.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(scratch.current.euler);
  }, [getState]);

  useFrame(({ camera }, delta) => {
    const store = useGameStore.getState();
    const { phase } = store;
    const s = scratch.current;
    const r = rig.current;
    const instant = reducedMotionRef.current;
    const look = { yaw: yawRef, pitch: pitchRef, targetYaw: targetYawRef, targetPitch: targetPitchRef };

    if (r.prevPhase !== phase) {
      handlePhaseChange(r.prevPhase, phase, { camera, bodyRef, look, s });
      r.prevPhase = phase;
    }
    if (GUIDED.has(phase)) {
      updateGuidedCamera(store, { camera, delta, instant, s });
      return;
    }

    // Wait for the physics body (a 2D → 3D deep link can arrive before it is there).
    const tp = bodyRef.current ? consumeTeleport() : null;
    if (tp) {
      bodyRef.current?.setTranslation({ x: tp.pos[0], y: tp.pos[1], z: tp.pos[2] });
      bodyRef.current?.setLinvel({ x: 0, y: 0, z: 0 });
      look.yaw.current = look.targetYaw.current = tp.yaw;
      look.pitch.current = look.targetPitch.current = tp.pitch;
      camera.position.set(tp.pos[0], tp.pos[1] - PLAYER_CONFIG.standingBodyY + r.eye, tp.pos[2]);
    }

    if (tp || instant || phase === 'robot') r.arrival.active = false;
    if (phase === 'explore') updateArrival(r.arrival, look, delta);
    if (phase === 'robot') aimAtRobot(look, camera, delta);
    if (phase === 'explore') updateHandGaze(r.hand, look, camera, delta);
    const seated = updateSeatCamera(r.seat, { camera, look, bodyRef, delta });
    look.yaw.current = instant ? look.targetYaw.current : damp(look.yaw.current, look.targetYaw.current, PLAYER_CONFIG.lookDampLambda, delta);
    look.pitch.current = instant ? look.targetPitch.current : damp(look.pitch.current, look.targetPitch.current, PLAYER_CONFIG.lookDampLambda, delta);

    const body = bodyRef.current;
    const vel = body?.linvel() || { x: 0, y: 0, z: 0 };
    s.v.set(1, 0, 0).applyAxisAngle(THREE.Object3D.DEFAULT_UP, look.yaw.current);
    const strafe = vel.x * s.v.x + vel.z * s.v.z;
    const speed = Math.hypot(vel.x, vel.z);
    const grounded = Math.abs(vel.y) < PLAYER_CONFIG.groundedThreshold;
    const bob = updateHeadBob(r.bob, {
      speed, strafe, walkSpeed: PLAYER_CONFIG.walkSpeed, grounded, fallSpeed: -vel.y, delta,
      still: seated || phase !== 'explore' || instant, onStep: seated ? null : onStep,
    });
    s.euler.set(look.pitch.current, look.yaw.current, instant ? 0 : seated ? r.seat.roll : bob.roll, 'YXZ');
    camera.quaternion.setFromEuler(s.euler);
    updateLens(camera, { delta, speed, sprinting: !seated && speed > PLAYER_CONFIG.walkSpeed * 1.15 });
    if (seated || !body) return;

    const stance = useVisitorStore.getState().stance;
    r.eye = damp(r.eye, VISITOR_CONFIG.eye[stance] ?? VISITOR_CONFIG.eye.stand, VISITOR_CONFIG.eye.lambda, delta);
    const pos = body.translation();
    const eyeY = pos.y - PLAYER_CONFIG.standingBodyY + r.eye;
    camera.position.set(pos.x + s.v.x * bob.x, eyeY + (instant ? 0 : bob.y), pos.z + s.v.z * bob.x);
  });

  return null;
}
