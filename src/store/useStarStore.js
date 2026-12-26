import { create } from 'zustand';
import { STARS } from '@/config/stars.config';
import { LOST_STARS } from '@/data/stars';

const IDS = new Set(LOST_STARS.map((s) => s.id));

function read() {
  try {
    return JSON.parse(window.localStorage.getItem(STARS.storageKey) ?? '[]').filter((id) => IDS.has(id));
  } catch {
    return []; // storage unavailable or not ours
  }
}

function write(found) {
  try {
    window.localStorage.setItem(STARS.storageKey, JSON.stringify(found));
  } catch {
    /* kept for this visit only */
  }
}

/** Which of the eight lost stars the visitor has found, in the 2D pages and in the museum alike. */
export const useStarStore = create((set, get) => ({
  found: [],
  /** The stars kept from earlier visits are known (they are read after the first render). */
  loaded: false,
  /** The card with the hints. */
  open: false,

  load: () => !get().loaded && set({ found: read(), loaded: true }),
  /** Returns true for a star that had not been found yet. */
  find: (id) => {
    if (!IDS.has(id) || get().found.includes(id)) return false;
    const found = [...get().found, id];
    set({ found });
    write(found);
    return true;
  },
  setOpen: (open) => set({ open }),
  /** Hides them all again. */
  hideAgain: () => {
    set({ found: [], open: false });
    write([]);
  },
}));

export const hasAllStars = (s) => s.found.length === LOST_STARS.length;
/** Is the seal complete? Zelli's fez and the carpet turn gold. */
export const useAllStars = () => useStarStore(hasAllStars);
