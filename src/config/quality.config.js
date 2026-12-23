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
  /**
   * The museum is static, so the sun shadow map is rendered only for a few frames
   * after the scene (or a quality change) is ready instead of every frame.
   */
  shadowBakeFrames: 3,
  /**
   * Dynamic resolution (AutoQuality): after `badWindows` measuring windows below
   * `lowRatio` of the target, the pixel ratio drops (never by more than `maxDrop` at
   * once); after `goodWindows` smooth ones it climbs back. At `minDpr` the preset
   * itself steps down one tier for this session.
   */
  auto: { enabled: true, targetFps: 60, lowRatio: 0.88, windowSeconds: 0.75, badWindows: 2, goodWindows: 6, minDpr: 0.7, maxDrop: 0.75, climb: 1.12, ignoreAbove: 0.4 },
};

/** True when `featureTier` is included by the active preset's tier. */
export function tierIncluded(presetTier, featureTier) {
  return QUALITY_TIERS.indexOf(presetTier) >= QUALITY_TIERS.indexOf(featureTier);
}
