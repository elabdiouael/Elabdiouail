import { create } from 'zustand';

/** `free` = the mouse points at things instead of turning the view (B key, computers only). */
export const useCursorStore = create((set) => ({
  free: false,
  setFree: (free) => set({ free }),
}));
