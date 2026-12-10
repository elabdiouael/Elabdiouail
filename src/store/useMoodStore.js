'use client';

import { create } from 'zustand';
import { MOOD_CONFIG } from '@/config/mood.config';

const readStored = () => {
  if (typeof window === 'undefined') return MOOD_CONFIG.defaultMood;
  const v = window.localStorage.getItem(MOOD_CONFIG.storageKey);
  return MOOD_CONFIG.moods[v] ? v : MOOD_CONFIG.defaultMood;
};

/** Active time-of-day atmosphere (Morning / Golden Hour / Night Museum). */
export const useMoodStore = create((set, get) => ({
  mood: MOOD_CONFIG.defaultMood,
  hydrate: () => set({ mood: readStored() }),
  setMood: (mood) => {
    if (!MOOD_CONFIG.moods[mood]) return;
    window.localStorage.setItem(MOOD_CONFIG.storageKey, mood);
    set({ mood });
  },
  cycleMood: () => {
    const { order } = MOOD_CONFIG;
    get().setMood(order[(order.indexOf(get().mood) + 1) % order.length]);
  },
}));
