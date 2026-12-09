'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { getExhibitById, TOUR_STOPS } from '@/data/exhibitRegistry';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';
import { readViewPreset } from '@/lib/viewPreset';
import { clampWalkableXZ } from '@/lib/walkableArea';
import { usePointerLookInput } from '@/scene/Player/usePointerLookInput';
import { useGameStore } from '@/store/useGameStore';

const { damp } = THREE.MathUtils;
const GUIDED = new Set(['tour', 'inspect']);

/** Exhibit the camera should glide to in the current guided phase. */
function guidedExhibit({ phase, tourIndex, inspectId }) {
  if (phase === 'inspect') return getExhibitById(inspectId);
  return TOUR_STOPS[tourIndex] || TOUR_STOPS[0];
}

/**
 * First-person camera: damped mouse look + walking head-bob in explore,
 * smooth glides to exhibit viewpoints during the guided tour and inspect mode.
 */
export function CameraController({ bodyRef }) {
  const getState = useThree((s) => s.get);
  const yawRef = useRef(PLAYER_CONFIG.initialYaw);
  const pitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const targetYawRef = useRef(PLAYER_CONFIG.initialYaw);
  const targetPitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const bobRef = useRef({ phase: 0, blend: 0 });
  const prevPhaseRef = useRef('start');
  const scratch = useRef({ euler: new THREE.Euler(0, 0, 0, 'YXZ'), lookAt: new THREE.Vector3(), v: new THREE.Vector3() });
  const reducedMotionRef = useReducedMotionRef();
  usePointerLookInput(targetYawRef, targetPitchRef);

  useEffect(() => {
    const { camera } = getState();
    const preset = readViewPreset();
    const pos = preset ? preset.pos : PLAYER_CONFIG.spawnPosition;
    if (preset) {
      yawRef.current = targetYawRef.current = preset.yaw;
      pitchRef.current = targetPitchRef.current = preset.pitch;
      useGameStore.getState().enterExplore();
    }
    camera.position.set(pos[0], pos[1] + PLAYER_CONFIG.eyeHeightOffset, pos[2]);
    scratch.current.euler.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(scratch.current.euler);
  }, [getState]);

  useFrame(({ camera }, delta) => {
    const store = useGameStore.getState();
    const { phase } = store;
    const s = scratch.current;
    const prev = prevPhaseRef.current;

    if (prev !== phase) {
      if (GUIDED.has(phase) && !GUIDED.has(prev)) {
        releaseGalleryPointerLock();
        s.v.set(0, 0, -1).applyQuaternion(camera.quaternion);
        s.lookAt.copy(camera.position).addScaledVector(s.v, 3.5);
      } else if (GUIDED.has(prev) && phase === 'explore') {
        // Hand control back: drop the body where the camera is, keep its heading.
        const [x, z] = clampWalkableXZ(camera.position.x, camera.position.z);
        bodyRef.current?.setTranslation({ x, y: PLAYER_CONFIG.standingBodyY, z }, true);
        bodyRef.current?.setLinvel({ x: 0, y: 0, z: 0 }, true);
        s.euler.setFromQuaternion(camera.quaternion, 'YXZ');
        yawRef.current = targetYawRef.current = s.euler.y;
        pitchRef.current = targetPitchRef.current = THREE.MathUtils.clamp(s.euler.x, PLAYER_CONFIG.minPitch, PLAYER_CONFIG.maxPitch);
      }
      prevPhaseRef.current = phase;
    }

    if (GUIDED.has(phase)) {
      const exhibit = guidedExhibit(store);
      if (!exhibit) return;
      const { position, target } = getExhibitViewpoint(exhibit);
      const { positionDampLambda: pl, targetDampLambda: tl } = INTERACTION_CONFIG.tour;
      if (reducedMotionRef.current) {
        camera.position.copy(position);
        s.lookAt.copy(target);
      } else {
        camera.position.set(damp(camera.position.x, position.x, pl, delta), damp(camera.position.y, position.y, pl, delta), damp(camera.position.z, position.z, pl, delta));
        s.lookAt.set(damp(s.lookAt.x, target.x, tl, delta), damp(s.lookAt.y, target.y, tl, delta), damp(s.lookAt.z, target.z, tl, delta));
      }
      camera.lookAt(s.lookAt);
      return;
    }

    const instant = reducedMotionRef.current;
    yawRef.current = instant ? targetYawRef.current : damp(yawRef.current, targetYawRef.current, PLAYER_CONFIG.lookDampLambda, delta);
    pitchRef.current = instant ? targetPitchRef.current : damp(pitchRef.current, targetPitchRef.current, PLAYER_CONFIG.lookDampLambda, delta);
    s.euler.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(s.euler);

    const body = bodyRef.current;
    if (!body) return;
    const pos = body.translation();
    const vel = body.linvel();
    const grounded = Math.abs(vel.y) < PLAYER_CONFIG.groundedThreshold;
    const moving = phase === 'explore' && grounded && !instant
      ? THREE.MathUtils.clamp(Math.hypot(vel.x, vel.z) / PLAYER_CONFIG.walkSpeed, 0, 1.35)
      : 0;
    const bob = bobRef.current;
    bob.blend = damp(bob.blend, moving, 10, delta);
    if (moving > 0.05) bob.phase += delta * PLAYER_CONFIG.headBobFrequency * (0.75 + moving * 0.25);
    const bobY = Math.sin(bob.phase * 2) * PLAYER_CONFIG.headBobAmplitude * bob.blend;
    const swayX = Math.cos(bob.phase) * PLAYER_CONFIG.headBobSwayAmplitude * bob.blend;
    s.v.set(1, 0, 0).applyQuaternion(camera.quaternion).setY(0).normalize();
    camera.position.set(pos.x + s.v.x * swayX, pos.y + PLAYER_CONFIG.eyeHeightOffset + bobY, pos.z + s.v.z * swayX);
  });

  return null;
}
