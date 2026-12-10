'use client';

import { create } from 'zustand';

/**
 * Architectural Photo Mode: HUD hidden, minimal shutter. `shotRequest` is a
 * counter the in-canvas PhotoCapture watches to export the next frame as PNG.
 */
export const usePhotoStore = create((set, get) => ({
  active: false,
  shotRequest: 0,
  toggle: () => set({ active: !get().active }),
  exit: () => set({ active: false }),
  shoot: () => set({ shotRequest: get().shotRequest + 1 }),
}));
