'use client';

import { useEffect } from 'react';
import { switchSound, useFeelStore } from '@/portfolio2d/feel/feelStore';
import { allowSensors, asksFirst } from '@/portfolio2d/feel/sensors';

/** What a browser takes for a tap; the end of a scroll is not one, so it may take a few tries. */
const TAPS = ['touchend', 'click'];

/**
 * On a later visit the phone remembers the choice, but it wants one tap before a page may use sound or
 * the sensors again: the first one, anywhere, wakes both.
 */
export function useWakeOnTap() {
  useEffect(() => {
    const feel = useFeelStore.getState();
    feel.hydrate();
    const { answered, sound, tilt } = useFeelStore.getState();
    const todo = { sound: answered && sound, tilt: answered && tilt && asksFirst() };
    const stop = () => TAPS.forEach((type) => window.removeEventListener(type, wake));
    async function wake(e) {
      if (!navigator.userActivation || navigator.userActivation.isActive) {
        // The sound button speaks for itself.
        if (todo.sound && !e.target.closest?.('[data-own-sound]')) switchSound(true);
        todo.sound = false;
      }
      if (todo.tilt && (await allowSensors()) !== null) todo.tilt = false;
      if (!todo.sound && !todo.tilt) stop();
    }
    if (todo.sound || todo.tilt) TAPS.forEach((type) => window.addEventListener(type, wake));
    return stop;
  }, []);
}
