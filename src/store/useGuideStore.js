import { create } from 'zustand';

/**
 * Zelli leading the visitor through one or more stops (src/lib/robot/destination.js).
 * stage: null | 'lead' = on the way | 'there' = standing in front of the stop
 */
export const useGuideStore = create((set, get) => ({
  stops: [],
  index: 0,
  stage: null,
  /** The visitor lets it pull them along. */
  hand: false,
  /** Corners of the walk [{ x, z }], for the mini-map. */
  way: null,
  /** Goes up with every departure, so that the walk is planned anew. */
  run: 0,

  begin: (stops) => set((s) => ({ stops, index: 0, stage: 'lead', hand: false, way: null, run: s.run + 1 })),
  advance: () => set((s) => ({ index: s.index + 1, stage: 'lead', way: null, run: s.run + 1 })),
  arrive: () => get().stage === 'lead' && set({ stage: 'there', way: null }),
  end: () => get().stage && set({ stops: [], index: 0, stage: null, hand: false, way: null }),
  setHand: (hand) => get().hand !== hand && set({ hand }),
  setWay: (way) => set({ way }),
}));

export const currentStop = (s) => (s.stage ? s.stops[s.index] : null);
export const nextStop = (s) => (s.stage ? s.stops[s.index + 1] ?? null : null);
