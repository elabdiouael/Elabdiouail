'use client';

import { useLayoutEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { useKeyboardControls } from '@/hooks/useKeyboardControls';
import { guidePose } from '@/lib/robot/guidePose';
import { touchMove } from '@/lib/touchInput';
import { readViewPreset } from '@/lib/viewPreset';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { createVisitorBody } from '@/scene/physics/visitorBody';
import { useGameStore } from '@/store/useGameStore';
import { useGuideStore } from '@/store/useGuideStore';
import { useVisitorStore } from '@/store/useVisitorStore';

const WORLD_FORWARD = new THREE.Vector3(0, 0, -1);
const WORLD_RIGHT = new THREE.Vector3(1, 0, 0);

/** Turns keys and joystick into the visitor's walk. `bodyRef` receives the body the camera follows. */
export function Player({ bodyRef }) {
  const { camera } = useThree();
  const inputRef = useKeyboardControls();

  const forwardVecRef = useRef(new THREE.Vector3());
  const rightVecRef = useRef(new THREE.Vector3());
  const moveVecRef = useRef(new THREE.Vector3());
  const smoothVelRef = useRef({ x: 0, z: 0 });

  useLayoutEffect(() => {
    bodyRef.current = createVisitorBody(readViewPreset()?.pos || PLAYER_CONFIG.spawnPosition);
    return () => { bodyRef.current = null; };
  }, [bodyRef]);

  useFrame((_, delta) => {
    const body = bodyRef.current;
    if (!body) return;

    const { phase, isClassicView } = useGameStore.getState();

    const { seatId, stance } = useVisitorStore.getState();

    if (phase !== 'explore' || isClassicView || seatId) {
      smoothVelRef.current.x = 0;
      smoothVelRef.current.z = 0;
      body.setLinvel({ x: 0, y: 0, z: 0 });
      return;
    }

    const input = inputRef.current;
    const forward = forwardVecRef.current
      .copy(WORLD_FORWARD)
      .applyQuaternion(camera.quaternion);
    forward.y = 0;
    if (forward.lengthSq() > 0) forward.normalize();

    const right = rightVecRef.current
      .copy(WORLD_RIGHT)
      .applyQuaternion(camera.quaternion);
    right.y = 0;
    if (right.lengthSq() > 0) right.normalize();

    const moveZ = Number(input.forward) - Number(input.backward) - touchMove.y;
    const moveX = Number(input.right) - Number(input.left) + touchMove.x;

    const moveDir = moveVecRef.current.set(0, 0, 0);
    moveDir.addScaledVector(forward, moveZ);
    moveDir.addScaledVector(right, moveX);

    const { pull } = guidePose;
    const steers = moveDir.lengthSq() > 0;
    // Hand in hand with the robot, until the visitor takes a step of their own.
    if (steers && pull) useGuideStore.getState().setHand(false);
    const led = pull && !steers ? pull.speed : 0;
    if (led) moveDir.set(pull.x - camera.position.x, 0, pull.z - camera.position.z);
    const hasInput = steers || led > 0;
    // Keys are all or nothing; the joystick walks as slowly as it is pushed.
    if (led || moveDir.lengthSq() > 1) moveDir.normalize();

    const crouched = stance === 'crouch';
    const targetSpeed = led || ((input.sprint || touchMove.sprint) && !crouched
      ? PLAYER_CONFIG.sprintSpeed
      : PLAYER_CONFIG.walkSpeed * (crouched ? VISITOR_CONFIG.crouchSpeedScale : 1));

    const targetX = moveDir.x * targetSpeed;
    const targetZ = moveDir.z * targetSpeed;
    const lambda = hasInput
      ? PLAYER_CONFIG.movementAccelLambda
      : PLAYER_CONFIG.movementDecelLambda;

    smoothVelRef.current.x = THREE.MathUtils.damp(
      smoothVelRef.current.x,
      targetX,
      lambda,
      delta
    );
    smoothVelRef.current.z = THREE.MathUtils.damp(
      smoothVelRef.current.z,
      targetZ,
      lambda,
      delta
    );

    const { y: fall } = body.linvel();
    const jumps = input.jump && !crouched && Math.abs(fall) < PLAYER_CONFIG.groundedThreshold;
    body.setLinvel({ x: smoothVelRef.current.x, y: jumps ? PLAYER_CONFIG.jumpVelocity : fall, z: smoothVelRef.current.z });
    body.step(delta);

    const pos = body.translation();
    if (pos.y < -2) {
      const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
      body.setTranslation({ x: sx, y: sy, z: sz });
      body.setLinvel({ x: 0, y: 0, z: 0 });
      smoothVelRef.current.x = 0;
      smoothVelRef.current.z = 0;
    }
  });

  return null;
}
