import { create } from 'zustand';
import { QUALITY_CONFIG, QUALITY_TIERS } from '@/config/quality.config';
import { ROBOT } from '@/config/robot.config';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';
import { presetAvailable } from '@/lib/presetAvailable';
import { requestExhibitTeleport } from '@/lib/teleport';

/** The preset the visitor chose in the Esc menu, or null (also when this device no longer offers it). */
function readStoredQuality() {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(QUALITY_CONFIG.storageKey);
    return presetAvailable(stored) ? stored : null;
  } catch {
    return null;
  }
}

export const useGameStore = create((set, get) => ({
  phase: 'start',
  quality: readStoredQuality() ?? QUALITY_CONFIG.defaultPreset,
  /** True once assets are loaded, shaders compiled and the first frame rendered. */
  sceneReady: false,
  focusedId: null,
  tourIndex: 0,
  isPointerLocked: false,
  isClassicView: false,
  /** Exhibit whose theater / CV modal is open (phase 'inspect'). */
  inspectId: null,
  phaseBeforeInspect: 'explore',
  /** Where closing the robot's dialog (phase 'robot') returns to. */
  phaseBeforeRobot: 'explore',
  showPerf: false,
  soundOn: false,
  /** Exhibit a 2D → 3D deep link lands in front of (shown on the start screen). */
  arrivalId: null,

  enterExplore: () =>
    set({
      phase: 'explore',
      isClassicView: false,
      arrivalId: null,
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

  /**
   * Switch to the 2D Architectural Portfolio. The 3D museum (renderer, physics,
   * post-processing) unmounts, so the next visit reloads from the start screen.
   */
  openClassicView: () => {
    releaseGalleryPointerLock();
    set({
      isClassicView: true,
      isPointerLocked: false,
      phase: 'start',
      inspectId: null,
      focusedId: null,
      sceneReady: false,
    });
  },

  /** 2D → 3D: mount the museum, optionally standing in front of `exhibitId`. */
  enterMuseumAt: (exhibitId = null) => {
    const arrives = exhibitId ? requestExhibitTeleport(exhibitId) : false;
    set({
      isClassicView: false,
      phase: 'start',
      inspectId: null,
      focusedId: null,
      arrivalId: arrives ? exhibitId : null,
    });
  },

  setQuality: (preset) => {
    if (!presetAvailable(preset) || get().quality === preset) return;
    try {
      window.localStorage.setItem(QUALITY_CONFIG.storageKey, preset);
    } catch {
      /* storage unavailable (private mode) — keep in-memory value */
    }
    set({ quality: preset });
  },

  /** Starting preset for this machine; the visitor's own choice wins. */
  suggestQuality: (preset) => {
    if (!readStoredQuality() && presetAvailable(preset)) set({ quality: preset });
  },
  /** Crash recovery: this session runs on `preset` whatever was chosen (not persisted). */
  forceQuality: (preset) => set({ quality: preset }),

  /** Auto-quality: step one preset down for this session (not persisted). */
  stepQualityDown: () => {
    const i = QUALITY_TIERS.indexOf(get().quality);
    if (i <= 0) return false;
    set({ quality: QUALITY_TIERS[i - 1] });
    return true;
  },

  /** Talk to the robot companion: movement stops and the cursor is free for its dialog. */
  openRobot: () => {
    const { phase } = get();
    if (phase !== 'explore' && phase !== 'tour') return;
    set({ phase: 'robot', phaseBeforeRobot: phase });
    releaseGalleryPointerLock();
  },

  closeRobot: () => {
    if (get().phase === 'robot') set({ phase: get().phaseBeforeRobot });
  },

  openInspect: (id) => {
    if (id === ROBOT.id) return void get().openRobot();
    const { phase, inspectId } = get();
    if (!id || inspectId === id) return;
    const from = phase === 'inspect' ? get().phaseBeforeInspect : phase;
    // Switch phase BEFORE releasing pointer lock so the unlock doesn't open the pause menu.
    set({ phase: 'inspect', inspectId: id, phaseBeforeInspect: from === 'tour' ? 'tour' : 'explore' });
    releaseGalleryPointerLock();
  },

  closeInspect: () => {
    const { phaseBeforeInspect, inspectId } = get();
    if (!inspectId) return;
    set({ phase: phaseBeforeInspect, inspectId: null });
  },

  togglePerf: () => set((s) => ({ showPerf: !s.showPerf })),
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),

  setSceneReady: (ready) => {
    if (get().sceneReady === ready) return;
    set({ sceneReady: ready });
  },

  closeClassicView: () => get().enterMuseumAt(null),
}));
