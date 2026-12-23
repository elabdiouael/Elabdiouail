'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { onLook } from '@/lib/touchInput';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { sitOnGazedSeat } from '@/hooks/visitorKeys';
import { useGameStore } from '@/store/useGameStore';

/**
 * Mouse look (writes target yaw/pitch refs): with the pointer locked, or by dragging where
 * the browser refuses the lock; finger look from TouchControls. Click-to-lock,
 * click-to-inspect the focused exhibit, and pause on pointer-lock loss.
 */
export function usePointerLookInput(targetYawRef, targetPitchRef) {
  const getState = useThree((s) => s.get);

  useEffect(() => {
    const domElement = getState().gl.domElement;

    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === domElement;
      const store = useGameStore.getState();
      store.setPointerLocked(locked);
      if (!locked && store.phase === 'explore' && !store.isClassicView) store.pause();
    };

    /** Radians to turn right and look down. */
    const turn = (right, down) => {
      targetYawRef.current -= right;
      targetPitchRef.current = THREE.MathUtils.clamp(targetPitchRef.current - down, PLAYER_CONFIG.minPitch, PLAYER_CONFIG.maxPitch);
    };
    const offLook = onLook(turn);

    const onMouseMove = (event) => {
      const store = useGameStore.getState();
      if (store.phase !== 'explore' || store.isClassicView) return;
      const dragging = event.buttons === 1 && event.target === domElement;
      if (!store.isPointerLocked && !dragging) return;
      const k = store.isPointerLocked ? PLAYER_CONFIG.mouseSensitivity : -PLAYER_CONFIG.dragSensitivity;
      turn(event.movementX * k, event.movementY * k);
    };

    const onCanvasMouseDown = (event) => {
      if (event.button !== 0) return;
      const store = useGameStore.getState();
      if (store.isClassicView || store.phase !== 'explore') return;
      if (!store.isPointerLocked) requestGalleryPointerLock();
      else if (store.focusedId) store.openInspect(store.focusedId);
      else sitOnGazedSeat();
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    document.addEventListener('mousemove', onMouseMove);
    domElement.addEventListener('mousedown', onCanvasMouseDown);
    return () => {
      offLook();
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      domElement.removeEventListener('mousedown', onCanvasMouseDown);
    };
  }, [getState, targetYawRef, targetPitchRef]);
}
