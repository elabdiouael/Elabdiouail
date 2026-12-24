/**
 * Graphics presets toggled from the Esc menu (persisted in localStorage); the first
 * visit starts on the one lib/deviceProfile.js picks for the machine.
 *
 * `maxDpr`, `maxPixels` = sharpness of the canvas. `scenePixels` = how many of those the
 * museum itself is drawn with at most: beyond it, and whenever AutoQuality needs to save
 * time, it is drawn smaller and enlarged along its edges (postprocessing/passes/EnlargePass.js).
 * `composer` = the film pipeline; without it the film look runs inside the materials.
 * `contactShade` = soft dark lines where things touch: 'always', or only when the lightmaps
 * (which have them for the building) are missing. `fullTextures` = stream the
 * full-size textures once the visitor is inside. `physical` = clearcoat / sheen layers.
 * `probes`: 'live' photographs each room for its reflections, 'baked' loads the pictures
 * (npm run bake:probes). `portalTier` gates RectAreaLight panels tagged high / ultra.
 * `auto` overrides QUALITY_CONFIG.auto. `touch` = what changes on a phone or tablet:
 * the same picture, on a budget for a small screen and little memory.
 */
export const QUALITY_PRESETS = {
  ultra: {
    label: 'Ultra',
    maxDpr: 2,
    maxPixels: 8.3e6,
    scenePixels: 5.2e6,
    composer: true,
    fullTextures: true,
    physical: true,
    probes: 'live',
    probeResolution: 256,
    anisotropy: 16,
    shadowMapSize: 2048,
    shadowRadius: 3,
    contactShade: 'always',
    contactSamples: 10,
    bloom: true,
    grain: true,
    portalTier: 'ultra',
    dustCount: 120,
    maxPlayingVideos: 2,
    screenBounceLights: 2,
    touch: { maxDpr: 2.5, maxPixels: 2.1e6, scenePixels: 1.2e6, fullTextures: false, probes: 'baked', anisotropy: 8, contactSamples: 8, dustCount: 60, maxPlayingVideos: 1, screenBounceLights: 1 },
  },
  high: {
    label: 'High',
    maxDpr: 1.5,
    maxPixels: 5.2e6,
    scenePixels: 3.2e6,
    composer: true,
    fullTextures: true,
    physical: true,
    probes: 'live',
    probeResolution: 256,
    anisotropy: 16,
    shadowMapSize: 2048,
    shadowRadius: 2,
    contactShade: 'unbaked',
    contactSamples: 8,
    bloom: true,
    grain: true,
    portalTier: 'high',
    dustCount: 120,
    maxPlayingVideos: 2,
    screenBounceLights: 1,
    touch: { maxDpr: 2.25, maxPixels: 1.7e6, scenePixels: 1e6, fullTextures: false, probes: 'baked', anisotropy: 8, dustCount: 60, maxPlayingVideos: 1 },
  },
  performance: {
    label: 'Performance',
    maxDpr: 1.25,
    maxPixels: 3.2e6,
    scenePixels: 1.6e6,
    composer: true,
    fullTextures: false,
    physical: true,
    probes: 'baked',
    probeResolution: 256,
    anisotropy: 4,
    shadowMapSize: 1024,
    shadowRadius: 1.5,
    contactShade: null,
    contactSamples: 8,
    bloom: false,
    grain: false,
    portalTier: 'performance',
    dustCount: 60,
    maxPlayingVideos: 1,
    screenBounceLights: 0,
    touch: { maxDpr: 2, maxPixels: 1.5e6, scenePixels: 0.8e6 },
  },
  /** Old phones and very old PCs: one forward pass, hardware antialiasing, sharp but few pixels. */
  lite: {
    label: 'Lite',
    maxDpr: 2.25,
    maxPixels: 1.5e6,
    scenePixels: 1.5e6,
    composer: false,
    fullTextures: false,
    physical: false,
    probes: 'baked',
    probeResolution: 128,
    anisotropy: 4,
    shadowMapSize: 1024,
    shadowRadius: 1,
    contactShade: null,
    contactSamples: 0,
    bloom: false,
    grain: false,
    portalTier: 'performance',
    dustCount: 0,
    maxPlayingVideos: 1,
    screenBounceLights: 0,
    auto: { targetFps: 45, minDpr: 0.5 },
    touch: { auto: { targetFps: 45, minDpr: 1.2 } },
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
   * Share of its pixel budget the museum starts at, by graphics card (deviceProfile
   * `power`); AutoQuality moves on from there. Full-size textures and live room
   * reflections are for strong cards only: on the others nobody would see them.
   */
  startScale: { strong: 1, normal: 0.8, weak: 0.62 },
  /**
   * Dynamic resolution (AutoQuality): after `badWindows` measuring windows below
   * `lowRatio` of the target, the museum is drawn smaller (never by more than `maxDrop`
   * at once); after `goodWindows` smooth ones it tries `climb` times more, and a try that
   * fails is taken back and not repeated for `forgetWindows`. At `minScale` (Lite:
   * `minDpr`) the preset itself steps down one tier for this session. Below `panicRatio`
   * of the target the first slow window is enough. When the way down to the minimum did
   * not even gain `gain`, pixels are not the problem (a phone saving battery holds
   * 30 fps): from `playableFps` on, the sharpness comes back and that rate is accepted.
   * A frame longer than `ignoreAbove` is a stall, unless `stallFrames` follow each other.
   */
  auto: {
    enabled: true, targetFps: 60, lowRatio: 0.88, windowSeconds: 0.75,
    badWindows: 2, goodWindows: 6, forgetWindows: 60, minScale: 0.5, minDpr: 0.7,
    maxDrop: 0.75, climb: 1.12, gain: 1.15, playableFps: 26,
    ignoreAbove: 0.4, stallFrames: 4, panicRatio: 0.55,
  },
};

/** Pixel ratio of the canvas for a window of `width` × `height` CSS pixels. */
export function presetDpr({ maxDpr, maxPixels }, width, height, native = 1) {
  return Math.min(native, maxDpr, Math.sqrt(maxPixels / Math.max(1, width * height)));
}

/** Largest renderScale the preset allows on a canvas of `pixels` pixels. */
export function presetScale({ scenePixels }, pixels) {
  return Math.min(1, Math.sqrt(scenePixels / Math.max(1, pixels)));
}

/** True when `featureTier` is included by the active preset's tier. */
export function tierIncluded(presetTier, featureTier) {
  return QUALITY_TIERS.indexOf(presetTier) >= QUALITY_TIERS.indexOf(featureTier);
}
