/**
 * Graphics presets toggled from the Esc menu (persisted in localStorage).
 * `portalTier` gates RectAreaLight panels tagged ultra / high / performance.
 */
export const QUALITY_PRESETS = {
  ultra: {
    label: 'Ultra',
    maxDpr: 1.5,
    shadowMapSize: 2048,
    shadowRadius: 3,
    ao: true,
    aoHalfRes: true,
    aoSamples: 8,
    aoDenoiseSamples: 4,
    bloom: true,
    grain: true,
    portalTier: 'ultra',
    dustCount: 120,
    maxPlayingVideos: 2,
    screenBounceLights: 2,
  },
  high: {
    label: 'High',
    maxDpr: 1.25,
    shadowMapSize: 2048,
    shadowRadius: 2,
    ao: true,
    aoHalfRes: true,
    aoSamples: 6,
    aoDenoiseSamples: 2,
    bloom: true,
    grain: true,
    portalTier: 'high',
    dustCount: 120,
    maxPlayingVideos: 2,
    screenBounceLights: 1,
  },
  performance: {
    label: 'Performance',
    maxDpr: 1,
    shadowMapSize: 1024,
    shadowRadius: 1.5,
    ao: false,
    aoHalfRes: true,
    aoSamples: 6,
    aoDenoiseSamples: 2,
    bloom: false,
    grain: false,
    portalTier: 'performance',
    dustCount: 60,
    maxPlayingVideos: 1,
    screenBounceLights: 0,
  },
};

/** Ordering used to decide which tiered features a preset includes. */
export const QUALITY_TIERS = ['performance', 'high', 'ultra'];

export const QUALITY_CONFIG = {
  defaultPreset: 'high',
  storageKey: 'museum-quality-preset',
  /** PerformanceMonitor decline floor regardless of preset. */
  degradedDpr: 1,
  /**
   * The museum is static, so the sun shadow map is rendered only for a few frames
   * after the scene (or a quality change) is ready instead of every frame.
   */
  shadowBakeFrames: 3,
  /**
   * Auto-quality: drei PerformanceMonitor samples FPS; on a sustained decline the
   * DPR drops to `degradedDpr` first, then (after `stepAfterDeclines` more declines,
   * spaced by `cooldownMs`) the preset steps down one tier for this session.
   */
  auto: { enabled: true, stepAfterDeclines: 2, cooldownMs: 6000, monitorMs: 250, iterations: 12 },
};

/** True when `featureTier` is included by the active preset's tier. */
export function tierIncluded(presetTier, featureTier) {
  return QUALITY_TIERS.indexOf(presetTier) >= QUALITY_TIERS.indexOf(featureTier);
}
