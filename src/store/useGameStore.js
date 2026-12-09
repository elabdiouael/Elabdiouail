import { create } from 'zustand';
import { TOUR_STOPS } from '@/data/projects';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';

export const useGameStore = create((set, get) => ({
  phase: 'start',
  focusedId: null,
  tourIndex: 0,
  isPointerLocked: false,
  isClassicView: false,

  enterExplore: () =>
    set({
      phase: 'explore',
      isClassicView: false,
    }),

  startTour: (startIndex = 0) => {
    releaseGalleryPointerLock();
    const safeIndex =
      ((startIndex % TOUR_STOPS.length) + TOUR_STOPS.length) % TOUR_STOPS.length;
    const targetStop = TOUR_STOPS[safeIndex];
    set({
      phase: 'tour',
      tourIndex: safeIndex,
      focusedId: targetStop ? targetStop.id : null,
      isPointerLocked: false,
      isClassicView: false,
    });
  },

  exitTour: (nextPhase = 'explore') =>
    set({
      phase: nextPhase,
      focusedId: null,
      isClassicView: false,
    }),

  nextExhibit: () => {
    const { tourIndex } = get();
    const nextIndex = (tourIndex + 1) % TOUR_STOPS.length;
    const stop = TOUR_STOPS[nextIndex];
    set({
      tourIndex: nextIndex,
      focusedId: stop ? stop.id : null,
    });
  },

  prevExhibit: () => {
    const { tourIndex } = get();
    const prevIndex = (tourIndex - 1 + TOUR_STOPS.length) % TOUR_STOPS.length;
    const stop = TOUR_STOPS[prevIndex];
    set({
      tourIndex: prevIndex,
      focusedId: stop ? stop.id : null,
    });
  },

  setFocused: (id) => {
    if (get().focusedId === id) return;
    set({ focusedId: id });
  },

  setPointerLocked: (locked) => {
    if (get().isPointerLocked === locked) return;
    set({ isPointerLocked: locked });
  },

  pause: () => {
    const { phase } = get();
    if (phase === 'explore') {
      releaseGalleryPointerLock();
      set({ phase: 'paused', isPointerLocked: false });
    }
  },

  resume: () =>
    set({
      phase: 'explore',
      isClassicView: false,
    }),

  openClassicView: () => {
    releaseGalleryPointerLock();
    set({
      isClassicView: true,
      isPointerLocked: false,
    });
  },

  closeClassicView: () =>
    set({
      isClassicView: false,
    }),
}));
