/**
 * Real CC0 Poly Haven assets downloaded by `npm run assets:fetch`
 * (see public/assets/asset-manifest.json for provenance & licenses).
 */
const TEX = '/assets/textures';
const MODELS = '/assets/models';

/**
 * `albedoMean` = measured mean linear albedo of the scan. When present, the
 * material divides by it so the scan only contributes surface *variation*
 * and the configured material color sets the true brightness/hue.
 */
const pbrSet = (id, res, albedoMean = null) => ({
  albedoMean,
  map: `${TEX}/${id}/${id}_diff_${res}.jpg`,
  normalMap: `${TEX}/${id}/${id}_nor_gl_${res}.jpg`,
  arm: `${TEX}/${id}/${id}_arm_${res}.jpg`,
});

export const ASSETS_CONFIG = {
  dracoDecoderPath: '/draco/',
  hdri: '/assets/hdri/bellapais_abbey_ruins_2k.hdr',

  textures: {
    floorOak: pbrSet('wood_floor', '2k', [0.217, 0.117, 0.055]),
    tadelakt: pbrSet('plastered_wall', '1k', [0.435, 0.392, 0.334]),
    limestone: pbrSet('marble_01', '1k', [0.443, 0.337, 0.194]),
    cedar: pbrSet('european_walnut_veneer_04', '1k'),
    // rough_linen albedo is dyed blue: only its weave normal + ARM are used (see useAlbedo).
    linen: pbrSet('rough_linen', '1k'),
    exteriorPlaster: pbrSet('patterned_clay_plaster', '1k', [0.376, 0.283, 0.215]),
    patioTiles: pbrSet('terracotta_floor_tiles', '1k', [0.075, 0.02, 0.01]),
    grass: pbrSet('leafy_grass', '1k', [0.311, 0.229, 0.101]),
  },

  /** `nodes` = optional list of node names to keep (models shipping several variants). */
  models: {
    plantTall: { path: `${MODELS}/potted_plant_02.glb` },
    plantBushy: {
      path: `${MODELS}/pachira_aquatica_01.glb`,
      nodes: ['pachira_aquatica_01_bark_b', 'pachira_aquatica_01_leaves_b'],
    },
    plantSmall: {
      path: `${MODELS}/potted_plant_04.glb`,
      nodes: ['potted_plant_04_dirt', 'potted_plant_04_plant', 'potted_plant_04_pot'],
    },
    vaseAntique: { path: `${MODELS}/antique_ceramic_vase_01.glb` },
    vaseCeramic: { path: `${MODELS}/ceramic_vase_02.glb` },
    brassVase: { path: `${MODELS}/brass_vase_01.glb` },
    jug: { path: `${MODELS}/jug_01.glb` },
    lantern: { path: `${MODELS}/Lantern_01.glb` },
    teapot: {
      path: `${MODELS}/tea_set_01.glb`,
      nodes: ['tea_set_01_teapot_01', 'tea_set_01_teapot_01_lid'],
    },
    teaCup: { path: `${MODELS}/tea_set_01.glb`, nodes: ['tea_set_01_cup_small_01'] },
    sugarBowl: {
      path: `${MODELS}/tea_set_01.glb`,
      nodes: ['tea_set_01_sugar_cup_01', 'tea_set_01_sugar_cup_01_lid'],
    },
    booksShort: {
      path: `${MODELS}/book_encyclopedia_set_01.glb`,
      nodes: Array.from({ length: 7 }, (_, i) => `book_encyclopedia_set_01_book${String(i + 1).padStart(2, '0')}`),
    },
    pillowChevron: { path: `${MODELS}/throw_pillows_01.glb`, nodes: ['throw_pillows_01_pillow01'] },
    pillowStripe: { path: `${MODELS}/throw_pillows_01.glb`, nodes: ['throw_pillows_01_pillow02'] },
    shrubA: { path: `${MODELS}/shrub_02.glb`, nodes: ['shrub_02_b'] },
    shrubB: { path: `${MODELS}/shrub_02.glb`, nodes: ['shrub_02_c'] },
  },

  /** Default envMapIntensity applied to every loaded glTF material. */
  modelEnvMapIntensity: 1.0,
};
