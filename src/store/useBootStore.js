import { create } from 'zustand';

/**
 * What the loading page shows while the museum starts.
 * stage: 'engine' (code) → 'assets' → 'shaders' → 'light' → 'ready'; `progress` = 0..1 of that stage.
 * problem: null | 'lost' | 'failed' | 'unsupported' (no 3D: the 2D site explains it).
 */
export const useBootStore = create((set, get) => ({
  stage: 'engine',
  progress: 0,
  problem: null,

  report: (stage, progress = 0) => {
    const s = get();
    if (s.stage === stage && Math.abs(s.progress - progress) < 0.004) return;
    set({ stage, progress });
  },
  reset: () => set({ stage: 'engine', progress: 0 }),
  setProblem: (problem) => set({ problem }),
}));
