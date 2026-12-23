import { create } from 'zustand';

const STORAGE_KEY = 'gallery-lighting-mode';

function readPreference() {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'realtime';
  } catch {
    return true;
  }
}

/**
 * Lighting mode: Baked GI (Blender Cycles lightmaps) vs Real-Time (procedural
 * Architectural GI). `bakeStatus` reflects /assets/baked/bake-manifest.json:
 * 'checking' | 'missing' | 'loading' | 'ready' | 'error'. `lightingReady` turns true
 * once the shell is lit for good (lightmaps bound, or none to bind): the warm-up
 * waits for it so shaders compile only once.
 */
export const useLightingStore = create((set, get) => ({
  bakeStatus: 'checking',
  lightingReady: false,
  preferBaked: readPreference(),
  setBakeStatus: (bakeStatus) => {
    if (get().bakeStatus !== bakeStatus) set({ bakeStatus });
  },
  setLightingReady: () => set({ lightingReady: true }),
  /** A new scene starts: nothing is lit yet. */
  resetLighting: () => set({ bakeStatus: 'checking', lightingReady: false }),
  setPreferBaked: (preferBaked) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preferBaked ? 'baked' : 'realtime');
    } catch {
      /* storage unavailable: keep in memory */
    }
    set({ preferBaked });
  },
}));

/** True when the baked lightmaps are loaded AND selected. */
export const selectBakedActive = (s) => s.bakeStatus === 'ready' && s.preferBaked;
