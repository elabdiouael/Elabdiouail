/**
 * Graphics presets toggled from the Esc menu (persisted in localStorage).
 * Ultra targets high-end desktop GPUs; Balanced keeps mid-range laptops fluid.
 */
export const QUALITY_PRESETS = {
  ultra: {
    label: 'Ultra',
    maxDpr: 2,
    shadowMapSize: 4096,
    shadowRadius: 3,
    aoHalfRes: false,
    aoSamples: 16,
    aoDenoiseSamples: 8,
    windowPortalLights: true,
    allWindowPortals: true,
    dustCount: 900,
    practicalSpots: true,
  },
  balanced: {
    label: 'Balanced',
    maxDpr: 1.25,
    shadowMapSize: 2048,
    shadowRadius: 2,
    aoHalfRes: true,
    aoSamples: 8,
    aoDenoiseSamples: 4,
    windowPortalLights: true,
    allWindowPortals: false,
    dustCount: 350,
    practicalSpots: false,
  },
};

export const QUALITY_CONFIG = {
  defaultPreset: 'ultra',
  storageKey: 'gallery-quality-preset',
  /** PerformanceMonitor decline floor regardless of preset. */
  degradedDpr: 1,
};
