'use client';

import { useEffect, useRef } from 'react';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { ROBOT } from '@/config/robot.config';
import { toggleFreeCursor } from '@/lib/freeCursor';
import { useGameStore } from '@/store/useGameStore';
import { useMoodStore } from '@/store/useMoodStore';
import { usePhotoStore } from '@/store/usePhotoStore';
import { useMapStore } from '@/store/useMapStore';
import { useStarStore } from '@/store/useStarStore';
import { handleVisitorKey } from './visitorKeys';

const INITIAL_INPUT = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  jump: false,
};

function matchesKey(code, list) {
  return Array.isArray(list) && list.includes(code);
}

export function useKeyboardControls() {
  const inputRef = useRef({ ...INITIAL_INPUT });

  useEffect(() => {
    const { keys } = INTERACTION_CONFIG;

    const resetMovement = () => {
      Object.assign(inputRef.current, INITIAL_INPUT);
    };

    const setMovementFlag = (code, isDown) => {
      const state = inputRef.current;
      if (matchesKey(code, keys.forward)) state.forward = isDown;
      if (matchesKey(code, keys.backward)) state.backward = isDown;
      if (matchesKey(code, keys.left)) state.left = isDown;
      if (matchesKey(code, keys.right)) state.right = isDown;
      if (matchesKey(code, keys.sprint)) state.sprint = isDown;
      if (matchesKey(code, keys.jump)) state.jump = isDown;
    };

    const onKeyDown = (event) => {
      const { code } = event;
      const store = useGameStore.getState();

      if (store.phase === 'inspect') {
        // Modals own the keyboard (video scrubbing, focus trap); only Esc closes them.
        if (matchesKey(code, keys.pause) && !event.repeat) store.closeInspect();
        return;
      }

      if (store.phase === 'robot') {
        // Its dialog owns the keyboard: letters are for typing.
        if (matchesKey(code, keys.pause) && !event.repeat) store.closeRobot();
        return;
      }

      const targetTag = event.target?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      if (!event.repeat && !store.isClassicView) {
        if (matchesKey(code, keys.perfToggle)) store.togglePerf();
        if (matchesKey(code, keys.soundToggle)) store.toggleSound();
        if (matchesKey(code, keys.moodToggle)) useMoodStore.getState().cycleMood();
        if (matchesKey(code, keys.cursorToggle) && store.phase === 'explore' && !usePhotoStore.getState().active) toggleFreeCursor();
        if (matchesKey(code, keys.photoToggle) && (store.phase === 'explore' || store.phase === 'tour')) usePhotoStore.getState().toggle();
        if (matchesKey(code, ROBOT.keys.talk) && !usePhotoStore.getState().active && (store.phase === 'explore' || store.phase === 'tour')) {
          event.preventDefault(); // the R must not land in the question field
          store.openRobot();
          return;
        }
        if (matchesKey(code, keys.mapToggle) && store.phase === 'explore' && !usePhotoStore.getState().active) {
          useMapStore.getState().openMap();
          store.pause();
          return;
        }
      }

      if (!event.repeat && matchesKey(code, keys.starsToggle) && store.phase === 'explore' && !store.isClassicView && !usePhotoStore.getState().active) {
        useStarStore.getState().setOpen(true);
        store.pause();
        return;
      }

      // Esc leaves Photo Mode before anything else.
      if (matchesKey(code, keys.pause) && usePhotoStore.getState().active) {
        usePhotoStore.getState().exit();
        return;
      }

      if (store.phase === 'tour' && !store.isClassicView && !event.repeat) {
        if (matchesKey(code, keys.tourNext)) {
          event.preventDefault();
          store.nextExhibit();
          return;
        }
        if (matchesKey(code, keys.tourPrev)) {
          event.preventDefault();
          store.prevExhibit();
          return;
        }
      }

      if (store.phase === 'explore' && !store.isClassicView && !event.repeat && handleVisitorKey(code, store) === 'consume') {
        event.preventDefault();
        return;
      }

      setMovementFlag(code, true);

      if (event.repeat) return;

      if (matchesKey(code, keys.interact)) {
        const canInspect = !store.isClassicView && (store.phase === 'explore' || store.phase === 'tour');
        if (canInspect && store.focusedId) store.openInspect(store.focusedId);
        return;
      }

      if (
        matchesKey(code, keys.tourToggle) &&
        store.phase === 'explore' &&
        !store.isClassicView
      ) {
        store.startTour(0);
        return;
      }

      if (matchesKey(code, keys.pause)) {
        if (store.isClassicView) {
          store.closeClassicView();
        } else if (store.phase === 'tour') {
          store.exitTour('explore');
        } else if (store.phase === 'explore' && !store.isPointerLocked) {
          store.pause();
        }
      }
    };

    const onKeyUp = (event) => {
      setMovementFlag(event.code, false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', resetMovement);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', resetMovement);
    };
  }, []);

  return inputRef;
}
