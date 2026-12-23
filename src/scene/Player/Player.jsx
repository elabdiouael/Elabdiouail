'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { useKeyboardControls } from '@/hooks/useKeyboardControls';
import { touchMove } from '@/lib/touchInput';
import { readViewPreset } from '@/lib/viewPreset';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';

const WORLD_FORWARD = new THREE.Vector3(0, 0, -1);
const WORLD_RIGHT = new THREE.Vector3(1, 0, 0);

export function Player({ bodyRef }) {
  const { camera } = useThree();
  const inputRef = useKeyboardControls();

  const forwardVecRef = useRef(new THREE.Vector3());
  const rightVecRef = useRef(new THREE.Vector3());
  const moveVecRef = useRef(new THREE.Vector3());
  const smoothVelRef = useRef({ x: 0, z: 0 });

  const initialPreset = readViewPreset()?.pos || PLAYER_CONFIG.spawnPosition;

  useFrame((_, delta) => {
    const body = bodyRef.current;
    if (!body) return;

    const { phase, isClassicView } = useGameStore.getState();

    const { seatId, stance } = useVisitorStore.getState();

    if (phase !== 'explore' || isClassicView || seatId) {
      smoothVelRef.current.x = 0;
      smoothVelRef.current.z = 0;
      const vel = body.linvel();
      if (vel.x !== 0 || vel.y !== 0 || vel.z !== 0) {
        body.setLinvel({ x: 0, y: 0, z: 0 }, true);
      }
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

    const hasInput = moveDir.lengthSq() > 0;
    // Keys are all or nothing; the joystick walks as slowly as it is pushed.
    if (moveDir.lengthSq() > 1) moveDir.normalize();

    const crouched = stance === 'crouch';
    const targetSpeed = (input.sprint || touchMove.sprint) && !crouched
      ? PLAYER_CONFIG.sprintSpeed
      : PLAYER_CONFIG.walkSpeed * (crouched ? VISITOR_CONFIG.crouchSpeedScale : 1);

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

    const currentVel = body.linvel();
    let nextY = currentVel.y;

    if (
      input.jump &&
      !crouched &&
      Math.abs(currentVel.y) < PLAYER_CONFIG.groundedThreshold
    ) {
      nextY = PLAYER_CONFIG.jumpVelocity;
    }

    body.setLinvel(
      {
        x: smoothVelRef.current.x,
        y: nextY,
        z: smoothVelRef.current.z,
      },
      true
    );

    const pos = body.translation();
    if (pos.y < -2) {
      const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
      body.setTranslation({ x: sx, y: sy, z: sz }, true);
      body.setLinvel({ x: 0, y: 0, z: 0 }, true);
      smoothVelRef.current.x = 0;
      smoothVelRef.current.z = 0;
    }
  });

  return (
    <RigidBody
      ref={bodyRef}
      colliders={false}
      type="dynamic"
      position={initialPreset}
      mass={PLAYER_CONFIG.mass}
      linearDamping={PLAYER_CONFIG.linearDamping}
      friction={PLAYER_CONFIG.friction}
      restitution={PLAYER_CONFIG.restitution}
      enabledRotations={[false, false, false]}
      lockRotations
    >
      <CapsuleCollider
        args={[PLAYER_CONFIG.capsuleHalfHeight, PLAYER_CONFIG.capsuleRadius]}
        friction={PLAYER_CONFIG.friction}
        restitution={PLAYER_CONFIG.restitution}
      />
    </RigidBody>
  );
}
