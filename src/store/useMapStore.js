import { create } from 'zustand';

/** Full museum map overlay (N). Opening it pauses the museum so the cursor is free. */
export const useMapStore = create((set) => ({
  open: false,
  openMap: () => set({ open: true }),
  closeMap: () => set({ open: false }),
}));
