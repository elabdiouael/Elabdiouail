import { create } from 'zustand';
import { TOUCH_CONFIG } from '@/config/touch.config';

const KEY = 'museum-look-speed';

function savedSpeed() {
  try {
    const saved = window.localStorage.getItem(KEY);
    return saved in TOUCH_CONFIG.lookSpeeds ? saved : 'normal';
  } catch {
    return 'normal';
  }
}

/**
 * Phone settings. `lookSpeed`: key of TOUCH_CONFIG.lookSpeeds, remembered.
 * Focus mode: `wanted` = the museum should fill the screen (again after each turn of the
 * phone, unless the visitor `declined`); `runway` = the page can scroll, so that a swipe
 * tucks Safari's bars away.
 */
export const useTouchStore = create((set) => ({
  lookSpeed: savedSpeed(),
  wanted: true,
  declined: false,
  runway: false,

  setLookSpeed: (lookSpeed) => {
    try {
      window.localStorage.setItem(KEY, lookSpeed);
    } catch {
      /* storage unavailable: kept for this visit */
    }
    set({ lookSpeed });
  },
  phoneTurned: () => set((s) => ({ wanted: !s.declined })),
  askFocus: () => set({ wanted: true, declined: false }),
  focusReached: () => set({ wanted: false }),
  declineFocus: () => set({ wanted: false, declined: true, runway: false }),
  setRunway: (runway) => set({ runway }),
}));
