import { create } from 'zustand';
import { setAmbientSound } from '@/lib/ambientSoundscape';
import { useGameStore } from '@/store/useGameStore';

const KEY = 'p2-feel';
const NONE = { tilt: false, sound: false, haptics: false };

function stored() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY));
  } catch {
    return null; // storage is blocked, or not ours: ask again
  }
}

function keep(choice) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // blocked: the choice lasts as long as the page
  }
}

/**
 * What the visitor switched on for this phone. `answered` = they have been asked (at the door),
 * `asking` = they opened the same card again from the foot of the page, `notice` = a line to show them.
 */
export const useFeelStore = create((set, get) => ({
  ...NONE,
  answered: false,
  asking: false,
  notice: null,
  hydrate: () => {
    const choice = get().answered ? null : stored();
    if (choice) set({ ...NONE, ...choice, answered: true });
  },
  choose: (choice, notice = null) => {
    keep(choice);
    set({ ...NONE, ...choice, answered: true, asking: false, notice });
  },
  ask: () => set({ asking: true }),
  leave: () => set({ asking: false }),
}));

/** Sound on or off, from a tap: a phone only lets a page make noise if the tap itself starts it. */
export function switchSound(on) {
  setAmbientSound(on);
  useGameStore.setState({ soundOn: on });
}
