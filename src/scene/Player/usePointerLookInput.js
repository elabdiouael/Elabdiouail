'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { sitOnGazedSeat } from '@/hooks/visitorKeys';
import { useGameStore } from '@/store/useGameStore';

/**
 * Pointer-lock mouse look (writes target yaw/pitch refs), click-to-lock,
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
      if (!store.isPointerLocked) requestGalleryPointerLock();
      else if (store.focusedId) store.openInspect(store.focusedId);
      else sitOnGazedSeat();
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    document.addEventListener('mousemove', onMouseMove);
    domElement.addEventListener('mousedown', onCanvasMouseDown);
    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      domElement.removeEventListener('mousedown', onCanvasMouseDown);
    };
  }, [getState, targetYawRef, targetPitchRef]);
}
