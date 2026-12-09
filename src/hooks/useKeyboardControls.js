'use client';

import { useEffect, useRef } from 'react';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { getExhibitById } from '@/data/projects';
import { useGameStore } from '@/store/useGameStore';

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

export function openFocusedExhibitLink() {
  const { focusedId, isClassicView, phase } = useGameStore.getState();
  if (isClassicView || (phase !== 'explore' && phase !== 'tour')) return false;
  if (!focusedId) return false;

  const exhibit = getExhibitById(focusedId);
  if (!exhibit || !exhibit.liveUrl) return false;

  window.open(exhibit.liveUrl, '_blank', 'noopener,noreferrer');
  return true;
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
      const targetTag = event.target?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      const { code } = event;
      const store = useGameStore.getState();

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

      setMovementFlag(code, true);

      if (event.repeat) return;

      if (matchesKey(code, keys.interact)) {
        openFocusedExhibitLink();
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
