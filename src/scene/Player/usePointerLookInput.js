'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { cursorPoint, moveCursorPoint } from '@/lib/aimPoint';
import { onLook } from '@/lib/touchInput';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { pickExhibitAt } from '@/hooks/useFocusRaycast';
import { sitOnGazedSeat } from '@/hooks/visitorKeys';
import { useCursorStore } from '@/store/useCursorStore';
import { useGameStore } from '@/store/useGameStore';

/**
 * Mouse look (writes target yaw/pitch refs): with the pointer locked, or by dragging where
 * the browser refuses the lock; finger look from TouchControls. Click-to-lock,
 * click-to-inspect the focused exhibit, and pause on pointer-lock loss. With the cursor
 * free (lib/freeCursor.js) the mouse never turns the view: a click opens what is under it.
 */
export function usePointerLookInput(targetYawRef, targetPitchRef) {
  const getState = useThree((s) => s.get);

  useEffect(() => {
    const domElement = getState().gl.domElement;

    const onPointerLockChange = () => {
      const locked = document.pointerLockElement === domElement;
      const store = useGameStore.getState();
      store.setPointerLocked(locked);
      if (!locked && store.phase === 'explore' && !store.isClassicView && !useCursorStore.getState().free) store.pause();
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
      if (useCursorStore.getState().free) return void moveCursorPoint(event, domElement);
      const dragging = event.buttons === 1 && event.target === domElement;
      if (!store.isPointerLocked && !dragging) return;
      const k = store.isPointerLocked ? PLAYER_CONFIG.mouseSensitivity : -PLAYER_CONFIG.dragSensitivity;
      turn(event.movementX * k, event.movementY * k);
    };

    const clickThing = (event) => {
      moveCursorPoint(event, domElement);
      const id = pickExhibitAt(cursorPoint.ndc.x, cursorPoint.ndc.y);
      if (id) useGameStore.getState().openInspect(id);
      else sitOnGazedSeat();
    };

    /** A clicked button must not keep the keyboard: Space is for jumping. */
    const onMouseDown = (event) => {
      if (useCursorStore.getState().free && useGameStore.getState().phase === 'explore' && event.target.closest?.('button')) event.preventDefault();
    };

    const onCanvasMouseDown = (event) => {
      if (event.button !== 0) return;
      const store = useGameStore.getState();
      if (store.isClassicView || store.phase !== 'explore') return;
      if (useCursorStore.getState().free) clickThing(event);
      else if (!store.isPointerLocked) requestGalleryPointerLock();
      else if (store.focusedId) store.openInspect(store.focusedId);
      else sitOnGazedSeat();
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    domElement.addEventListener('mousedown', onCanvasMouseDown);
    return () => {
      offLook();
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      domElement.removeEventListener('mousedown', onCanvasMouseDown);
    };
  }, [getState, targetYawRef, targetPitchRef]);
}
