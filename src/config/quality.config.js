/**
 * Graphics presets toggled from the Esc menu (persisted in localStorage).
 * Ultra targets high-end desktop GPUs; Balanced keeps mid-range laptops fluid.
 */
export const QUALITY_PRESETS = {
  ultra: {
    label: 'Ultra',
    maxDpr: 1.5,
    shadowMapSize: 4096,
    shadowRadius: 3,
    aoHalfRes: true,
    aoSamples: 12,
    aoDenoiseSamples: 6,
    windowPortalLights: true,
    allWindowPortals: true,
    dustCount: 700,
    practicalSpots: true,
  },
  balanced: {
    label: 'Balanced',
    maxDpr: 1,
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
  /**
   * The villa is static, so the sun shadow map is rendered only for a few frames
   * after the scene (or a quality change) is ready instead of every frame.
   */
  shadowBakeFrames: 3,
};
