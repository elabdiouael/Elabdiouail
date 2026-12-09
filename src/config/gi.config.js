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

  /** Baked GI (Blender Cycles → lightmaps on uv1). */
  baked: {
    manifestUrl: '/assets/baked/bake-manifest.json',
    lightMapIntensity: 1.25,
    /** Real-time fills scaled down when the baked lightmap supplies indirect light. */
    fillScale: { hemisphere: 0.25, portals: 0.35, environment: 0.75 },
    /** Presets whose N8AO is switched off in baked mode (Cycles already has the AO). */
    disableAOOn: ['high', 'performance'],
  },
};
