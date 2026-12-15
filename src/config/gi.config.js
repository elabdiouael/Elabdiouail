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
   * Blender Cycles bake (scripts/bake_lightmaps.py). Unit factors convert the
   * real-time rig (three.js intensities) into Cycles watts / W·m⁻².
   */
  bake: {
    resolution: 2048,
    samples: 128,
    units: { sun: 1.1, area: 18, spot: 160, point: 55, led: 6 },
    sky: { airDensity: 1.0, dustDensity: 1.2, ozoneDensity: 1.0, strength: 0.35 },
    spot: { angleDeg: 38, blend: 0.65, color: '#ffd2a1' }, // ~3000K gallery heads
    led: { color: '#ffc98e', height: 0.04 }, // ~2700K toe-kick strips
  },

  /** Baked GI (Blender Cycles → lightmaps on uv1). */
  baked: {
    manifestUrl: publicUrl('/assets/baked/bake-manifest.json'),
    /**
     * Bump whenever the static shell geometry changes. A bake made for another
     * version is stale (its geometry replaces the live one) and is ignored until
     * `npm run bake:lightmaps` is re-run; the procedural GI is used meanwhile.
     */
    shellVersion: 2,
    lightMapIntensity: 0.42,
    /** Real-time fills scaled down when the baked lightmap supplies indirect light. */
    fillScale: { hemisphere: 0.3, portals: 0.3, environment: 0.8, sun: 1.0 },
    /** Presets whose N8AO is switched off in baked mode (Cycles already has the AO). */
    disableAOOn: ['high', 'performance'],
  },
};
