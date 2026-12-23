/**
 * Graphics presets toggled from the Esc menu (persisted in localStorage); the first
 * visit starts on the one lib/deviceProfile.js picks for the machine.
 * `portalTier` gates RectAreaLight panels tagged ultra / high / performance.
 * `maxPixels` caps the rendered pixels, so a 4K monitor costs no more than a 1080p one.
 * `composer` = post-processing; without it the film look runs inside the materials.
 * `fullTextures` = stream the full-size textures once the visitor is inside.
 * `physical` = clearcoat / sheen layers on leather, velvet and glass.
 * `probes`: 'live' captures each room's reflections, 'baked' loads them (npm run bake:probes).
 * `auto` overrides QUALITY_CONFIG.auto for that preset.
 */
export const QUALITY_PRESETS = {
  ultra: {
    label: 'Ultra',
    maxDpr: 1.5,
    maxPixels: 5.2e6,
    composer: true,
    fullTextures: true,
    physical: true,
    probes: 'live',
    probeResolution: 256,
    anisotropy: 16,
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
    maxPixels: 3.2e6,
    composer: true,
    fullTextures: true,
    physical: true,
    probes: 'live',
    probeResolution: 256,
    anisotropy: 16,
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
    maxPixels: 2.1e6,
    composer: true,
    fullTextures: false,
    physical: true,
    probes: 'live',
    probeResolution: 256,
    anisotropy: 4,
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
  /** Phones and old PCs: one forward pass, hardware antialiasing, sharp but few pixels. */
  lite: {
    label: 'Lite',
    maxDpr: 2.25,
    maxPixels: 1.5e6,
    composer: false,
    fullTextures: false,
    physical: false,
    probes: 'baked',
    probeResolution: 128,
    anisotropy: 4,
    shadowMapSize: 1024,
    shadowRadius: 1,
    ao: false,
    aoHalfRes: true,
    aoSamples: 6,
    aoDenoiseSamples: 2,
    bloom: false,
    grain: false,
    portalTier: 'performance',
    dustCount: 0,
    maxPlayingVideos: 1,
    screenBounceLights: 0,
    auto: { targetFps: 45, minDpr: 0.5, minDprTouch: 1.2 },
  },
};

/** Ordering used to decide which tiered features a preset includes. */
export const QUALITY_TIERS = ['lite', 'performance', 'high', 'ultra'];

export const QUALITY_CONFIG = {
  defaultPreset: 'high',
  storageKey: 'museum-quality-preset',
  /**
   * The museum is static, so the sun shadow map is rendered only for a few frames
   * after the scene (or a quality change) is ready instead of every frame.
   */
  shadowBakeFrames: 3,
  /** Full-size textures (preset.fullTextures): first swap after entering, then one every interval. */
  textureStream: { startDelayMs: 2500, intervalMs: 160 },
  /**
   * Dynamic resolution (AutoQuality): after `badWindows` measuring windows below
   * `lowRatio` of the target, the pixel ratio drops (never by more than `maxDrop` at
   * once); after `goodWindows` smooth ones it climbs back. At `minDpr` the preset
   * itself steps down one tier for this session. Below `panicRatio` of the target the
   * first slow window is enough. A frame longer than `ignoreAbove` is a stall, unless
   * `stallFrames` of them follow each other: then the machine really is that slow.
   */
  auto: { enabled: true, targetFps: 60, lowRatio: 0.88, windowSeconds: 0.75, badWindows: 2, goodWindows: 6, minDpr: 0.7, maxDrop: 0.75, climb: 1.12, ignoreAbove: 0.4, stallFrames: 4, panicRatio: 0.55 },
};

/** Pixel ratio of a preset for a canvas of `width` × `height` CSS pixels. */
export function presetDpr({ maxDpr, maxPixels }, width, height, native = 1) {
  return Math.min(native, maxDpr, Math.sqrt(maxPixels / Math.max(1, width * height)));
}

/** True when `featureTier` is included by the active preset's tier. */
export function tierIncluded(presetTier, featureTier) {
  return QUALITY_TIERS.indexOf(presetTier) >= QUALITY_TIERS.indexOf(featureTier);
}
