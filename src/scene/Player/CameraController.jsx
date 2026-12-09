'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { TOUR_STOPS } from '@/data/projects';
import { openFocusedExhibitLink } from '@/hooks/useKeyboardControls';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import {
  releaseGalleryPointerLock,
  requestGalleryPointerLock,
} from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';

function clampWalkableXZ(x, z) {
  const { room, desk } = SCENE_CONFIG;
  const margin = PLAYER_CONFIG.capsuleRadius + 0.3;
  const safeZ = THREE.MathUtils.clamp(z, -room.halfDepth + margin, room.halfDepth - margin);
  const maxAbsX =
    Math.abs(safeZ) <= room.patioHalfDepth - margin
      ? room.halfWidth - margin
      : room.patioHalfWidth - margin;
  const safeX = THREE.MathUtils.clamp(x, -maxAbsX, maxAbsX);

  const halfDeskW = desk.plinthWidth / 2 + margin;
  const halfDeskD = desk.plinthDepth / 2 + margin;
  const dx = safeX - desk.position[0];
  const dz = safeZ - desk.position[2];

  if (Math.abs(dx) < halfDeskW && Math.abs(dz) < halfDeskD) {
    return [safeX, desk.position[2] + (dz >= 0 ? halfDeskD : -halfDeskD)];
  }
  return [safeX, safeZ];
}

export function CameraController({ bodyRef }) {
  const storeApi = useThree((s) => s.get);
  const yawRef = useRef(PLAYER_CONFIG.initialYaw);
  const pitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const targetYawRef = useRef(PLAYER_CONFIG.initialYaw);
  const targetPitchRef = useRef(PLAYER_CONFIG.initialPitch);
  const bobPhaseRef = useRef(0);
  const bobBlendRef = useRef(0);
  const prevPhaseRef = useRef('start');
  const eulerRef = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const tourLookAtRef = useRef(new THREE.Vector3(0, 1.65, 0));
  const forwardScratchRef = useRef(new THREE.Vector3());
  const rightScratchRef = useRef(new THREE.Vector3());
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const { camera, gl } = storeApi();
    const params = new URLSearchParams(window.location.search);
    const viewPreset = params.get('view');

    const presets = {
      sedari: { pos: [3.9, 0.86, 8.6], yaw: 1.02, pitch: -0.08 },
      hall: { pos: [2.85, 0.86, 9.65], yaw: 0.34, pitch: -0.07 },
      desk: { pos: [0.0, 0.86, 2.35], yaw: 0.0, pitch: -0.08 },
    };

    const chosen = viewPreset && presets[viewPreset];
    if (chosen) {
      yawRef.current = targetYawRef.current = chosen.yaw;
      pitchRef.current = targetPitchRef.current = chosen.pitch;
      camera.position.set(chosen.pos[0], chosen.pos[1] + PLAYER_CONFIG.eyeHeightOffset, chosen.pos[2]);
      if (bodyRef.current) {
        bodyRef.current.setTranslation(
          { x: chosen.pos[0], y: chosen.pos[1], z: chosen.pos[2] },
          true
        );
      }
      useGameStore.getState().enterExplore();
    } else {
      const [sx, sy, sz] = PLAYER_CONFIG.spawnPosition;
      camera.position.set(sx, sy + PLAYER_CONFIG.eyeHeightOffset, sz);
    }

    eulerRef.current.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(eulerRef.current);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMotionChange);

    const domElement = gl.domElement;
    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === domElement;
      const store = useGameStore.getState();
      store.setPointerLocked(locked);
      if (!locked && store.phase === 'explore' && !store.isClassicView) {
        store.pause();
      }
    };

    const onMouseMove = (event) => {
      const store = useGameStore.getState();
      if (store.phase !== 'explore' || !store.isPointerLocked || store.isClassicView) return;
      targetYawRef.current -= event.movementX * PLAYER_CONFIG.mouseSensitivity;
      targetPitchRef.current = THREE.MathUtils.clamp(
        targetPitchRef.current - event.movementY * PLAYER_CONFIG.mouseSensitivity,
        PLAYER_CONFIG.minPitch,
        PLAYER_CONFIG.maxPitch
      );
    };

    const onCanvasMouseDown = (event) => {
      if (event.button !== 0) return;
      const store = useGameStore.getState();
      if (store.isClassicView || store.phase !== 'explore') return;
      if (store.isPointerLocked) openFocusedExhibitLink();
      else requestGalleryPointerLock();
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    document.addEventListener('mousemove', onMouseMove);
    domElement.addEventListener('mousedown', onCanvasMouseDown);

    return () => {
      mq.removeEventListener('change', onMotionChange);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      domElement.removeEventListener('mousedown', onCanvasMouseDown);
    };
  }, [storeApi, bodyRef]);

  useFrame(({ camera }, delta) => {
    const { phase, tourIndex } = useGameStore.getState();
    const prevPhase = prevPhaseRef.current;

    if (prevPhase !== phase) {
      if (phase === 'tour') {
        releaseGalleryPointerLock();
        forwardScratchRef.current.set(0, 0, -1).applyQuaternion(camera.quaternion);
        tourLookAtRef.current.copy(camera.position).addScaledVector(forwardScratchRef.current, 3.5);
      } else if (prevPhase === 'tour' && phase === 'explore') {
        const [safeX, safeZ] = clampWalkableXZ(camera.position.x, camera.position.z);
        if (bodyRef.current) {
          bodyRef.current.setTranslation({ x: safeX, y: PLAYER_CONFIG.standingBodyY, z: safeZ }, true);
          bodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
        }
        eulerRef.current.setFromQuaternion(camera.quaternion, 'YXZ');
        yawRef.current = targetYawRef.current = eulerRef.current.y;
        pitchRef.current = targetPitchRef.current = THREE.MathUtils.clamp(
          eulerRef.current.x,
          PLAYER_CONFIG.minPitch,
          PLAYER_CONFIG.maxPitch
        );
      }
      prevPhaseRef.current = phase;
    }

    if (phase === 'tour') {
      const stop = TOUR_STOPS[tourIndex] || TOUR_STOPS[0];
      if (!stop) return;
      const { position, target } = getExhibitViewpoint(stop);
      const { positionDampLambda, targetDampLambda } = INTERACTION_CONFIG.tour;

      if (reducedMotionRef.current) {
        camera.position.copy(position);
        tourLookAtRef.current.copy(target);
      } else {
        camera.position.set(
          THREE.MathUtils.damp(camera.position.x, position.x, positionDampLambda, delta),
          THREE.MathUtils.damp(camera.position.y, position.y, positionDampLambda, delta),
          THREE.MathUtils.damp(camera.position.z, position.z, positionDampLambda, delta)
        );
        tourLookAtRef.current.set(
          THREE.MathUtils.damp(tourLookAtRef.current.x, target.x, targetDampLambda, delta),
          THREE.MathUtils.damp(tourLookAtRef.current.y, target.y, targetDampLambda, delta),
          THREE.MathUtils.damp(tourLookAtRef.current.z, target.z, targetDampLambda, delta)
        );
      }
      camera.lookAt(tourLookAtRef.current);
      return;
    }

    // Smooth mouse look damping
    if (reducedMotionRef.current) {
      yawRef.current = targetYawRef.current;
      pitchRef.current = targetPitchRef.current;
    } else {
      yawRef.current = THREE.MathUtils.damp(
        yawRef.current,
        targetYawRef.current,
        PLAYER_CONFIG.lookDampLambda,
        delta
      );
      pitchRef.current = THREE.MathUtils.damp(
        pitchRef.current,
        targetPitchRef.current,
        PLAYER_CONFIG.lookDampLambda,
        delta
      );
    }

    eulerRef.current.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(eulerRef.current);

    if (bodyRef.current) {
      const pos = bodyRef.current.translation();
      const vel = bodyRef.current.linvel();
      const horizSpeed = Math.hypot(vel.x, vel.z);
      const isGrounded = Math.abs(vel.y) < PLAYER_CONFIG.groundedThreshold;
      const movingFactor =
        phase === 'explore' && isGrounded && !reducedMotionRef.current
          ? THREE.MathUtils.clamp(horizSpeed / PLAYER_CONFIG.walkSpeed, 0, 1.35)
          : 0;

      bobBlendRef.current = THREE.MathUtils.damp(bobBlendRef.current, movingFactor, 10, delta);
      if (movingFactor > 0.05) {
        bobPhaseRef.current += delta * PLAYER_CONFIG.headBobFrequency * (0.75 + movingFactor * 0.25);
      }

      const bobY = Math.sin(bobPhaseRef.current * 2) * PLAYER_CONFIG.headBobAmplitude * bobBlendRef.current;
      const swayX = Math.cos(bobPhaseRef.current) * PLAYER_CONFIG.headBobSwayAmplitude * bobBlendRef.current;

      rightScratchRef.current.set(1, 0, 0).applyQuaternion(camera.quaternion);
      rightScratchRef.current.y = 0;
      rightScratchRef.current.normalize();

      camera.position.set(
        pos.x + rightScratchRef.current.x * swayX,
        pos.y + PLAYER_CONFIG.eyeHeightOffset + bobY,
        pos.z + rightScratchRef.current.z * swayX
      );
    }
  });

  return null;
}
