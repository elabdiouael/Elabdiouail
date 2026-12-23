import { publicUrl } from '@/config/site.config';

/**
 * Global-illumination tuning: the zero-extra-pass procedural Architectural GI
 * shader (real-time fallback) and the Blender Cycles lightmap bake / runtime.
 */
export const GI_CONFIG = {
  /** Procedural crevice + corner occlusion and warm floor bounce (materials/architecturalGI.js). */
  procedural: {
    floorReach: 0.45, // wall-floor crevice falloff (m)
    ceilingReach: 0.55, // wall-ceiling crevice falloff (m)
    cornerReach: 0.6, // vertical room-corner falloff (m)
    strength: 0.55, // max darkening of indirect light in a crevice
    directShare: 0.3, // share of the occlusion also applied to direct light
    bounceColor: [1.0, 0.86, 0.7], // warm travertine bounce tint on the lower wall third
    bounceStrength: 0.16,
    planeEpsilon: [0.006, 0.03], // a fragment ignores the plane it lies on
  },

  /**
   * Blender Cycles bake (scripts/bake_lightmaps.py). `units` = strengths in Cycles
   * watts: per head / bulb (spot, point = 4π × the real-time candela, sconce), per
   * meter of LED strip (toe, cove) and per screen (foyerScreen).
   */
  bake: {
    units: { spot: 170, point: 12.6, sconce: 13, toe: 2.2, cove: 9, foyerScreen: 5 },
    sky: { airDensity: 1.0, dustDensity: 1.2, ozoneDensity: 1.0, strength: 0.35 },
    /** Blend of the daylight layer: sky vs. sunlight bounced off the floor and walls. */
    daylightMix: { sky: 1, sunBounce: 1 },
    spot: { angleDeg: 44, blend: 0.8, color: '#ffdfbd' }, // ~3500K gallery heads
    led: { color: '#ffd8ad', height: 0.04 }, // ~3000K toe-kick strips and coves
  },

  /** Baked GI (Blender Cycles → two live-tinted lightmap layers per group). */
  baked: {
    manifestUrl: publicUrl('/assets/baked/bake-manifest.json'),
    /** Small lightmaps from `npm run assets:boot`. */
    bootUrl: publicUrl('/assets/boot/baked/'),
    /**
     * Bump whenever the static shell geometry changes. A bake made for another
     * version is ignored until `npm run bake:lightmaps` is re-run; the procedural
     * GI is used meanwhile.
     */
    shellVersion: 3,
    /** Exposure of each baked layer (1 = physical). */
    gain: { fixtures: 3.6, daylight: 3.9, house: 4.2, film: 3.6 },
    /** Camera-style white balance of the gallery fixtures (their Cycles colour stays physical). */
    fixturesTint: '#e9effc',
    /**
     * Color kept in the baked light. Bounces off oak and parquet are physically orange,
     * but the eye (and a camera) adapts to them: below 1 white plaster reads white.
     */
    chroma: { museum: 0.55, cinema: 0.65 },
    /** How strongly normal maps modulate the (directionless) lightmaps. */
    relief: 0.55,
    /** Fill light left for everything that has no lightmap (furniture, slats, people-height objects). */
    fillScale: { hemisphere: 0.35, environment: 1, sun: 1 },
    /** Polished floors mirror their own room probe (box-projected). */
    floorProbe: { intensity: 1 },
    /** Time of day → daylight layer tint (multiplies the sky + sun-bounce lightmaps). */
    night: { daylight: '#2c4274', daylightLevel: 0.35, fixtures: 0.52 },
    /** Share of the sun's color picked up by the daylight layer (golden hour is golden indoors too). */
    sunTint: 0.35,
    /** Presets whose N8AO is switched off in baked mode (Cycles already has the AO). */
    disableAOOn: ['high', 'performance'],
  },
};
