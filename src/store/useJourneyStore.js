import { create } from 'zustand';
import { TOUR_STOPS } from '@/data/exhibitRegistry';

const isStop = (id) => TOUR_STOPS.some((stop) => stop.id === id);

/** Which stops of the museum this visitor has seen (kept while switching 2D ↔ 3D). */
export const useJourneyStore = create((set, get) => ({
  seen: [],
  /** Counts the robot has already commented. */
  told: new Set(),
  /** Returns true the first time a stop is seen. */
  markSeen: (id) => {
    if (!isStop(id) || get().seen.includes(id)) return false;
    set({ seen: [...get().seen, id] });
    return true;
  },
}));
