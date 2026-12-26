import { publicUrl } from '@/config/site.config';

/**
 * Real CC0 Poly Haven assets downloaded by `npm run fetch-assets`, and the museum's own ones made in Blender (scripts/blender), then shrunk by `npm run assets:boot`
 * (see public/assets/asset-manifest.json for provenance & licenses).
 */
const FULL = publicUrl('/assets');
/** Small copies written by `npm run assets:boot`: what every device opens the museum with. */
const BOOT = publicUrl('/assets/boot');
const MODELS = `${BOOT}/models`;

/** Full-size twin of a boot model, streamed later on strong machines. */
export const fullModelPath = (path) => path.replace(BOOT, FULL);

/**
 * `albedoMean` = measured mean linear albedo of the scan. When present, the
 * material divides by it so the scan only contributes surface *variation*
 * and the configured material color sets the true brightness/hue.
 */
const pbrSet = (id, res, albedoMean = null) => {
  const file = (root, map, ext) => `${root}/textures/${id}/${id}_${map}_${res}.${ext}`;
  const maps = (root, ext) => ({ map: file(root, 'diff', ext), normalMap: file(root, 'nor_gl', ext), arm: file(root, 'arm', ext) });
  return { albedoMean, ...maps(BOOT, 'webp'), full: maps(FULL, 'jpg') };
};

export const ASSETS_CONFIG = {
  dracoDecoderPath: publicUrl('/draco/'),
  hdri: `${BOOT}/hdri/kloofendal_43d_clear_1k.hdr`,
  /** Room reflections of the Lite preset, one small panorama per room (`npm run bake:probes`). */
  probe: (zone) => `${BOOT}/probes/${zone}.hdr`,

  textures: {
    floorStone: pbrSet('marble_01', '2k', [0.442, 0.337, 0.194]),
    /** Drawn in Blender by scripts/blender/make_surfaces.py, which prints the means. */
    earth: pbrSet('strata_earth', '2k', [0.527, 0.395, 0.268]),
    concrete: pbrSet('board_concrete', '2k', [0.495, 0.437, 0.352]),
    plaster: pbrSet('combed_plaster', '1k', [0.81, 0.773, 0.73]),
    oak: pbrSet('oak_veneer_01', '1k', [0.358, 0.21, 0.097]),
    leather: pbrSet('brown_leather', '1k', [0.082, 0.027, 0.005]),
    parquet: pbrSet('herringbone_parquet', '2k', [0.294, 0.163, 0.075]),
    velvet: pbrSet('velour_velvet', '1k'),
    wool: pbrSet('wool_boucle', '1k', [0.236, 0.199, 0.159]),
  },

  /**
   * `nodes` = optional list of node names to keep (models shipping several variants).
   * `physical` = upgrade the scan's materials to MeshPhysicalMaterial with these props.
   */
  models: {
    loungeChair: { path: `${MODELS}/mid_century_lounge_chair.glb`, physical: { clearcoat: 0.22, clearcoatRoughness: 0.45 } },
    armChair: { path: `${MODELS}/modern_arm_chair_01.glb`, physical: { clearcoat: 0.2, clearcoatRoughness: 0.45 } },
    coffeeTable: { path: `${MODELS}/modern_coffee_table_01.glb` },
    plantTall: { path: `${MODELS}/potted_plant_02.glb` },
    plantBushy: {
      path: `${MODELS}/pachira_aquatica_01.glb`,
      nodes: ['pachira_aquatica_01_bark_b', 'pachira_aquatica_01_leaves_b'],
    },
    plantCalathea: { path: `${MODELS}/calathea_orbifolia_01.glb`, nodes: ['calathea_orbifolia_01_a'] },
    bust: { path: `${MODELS}/marble_bust_01.glb` },
    vaseA: { path: `${MODELS}/ceramic_vase_03.glb` },
    vaseB: { path: `${MODELS}/ceramic_vase_04.glb` },
    books: {
      path: `${MODELS}/book_encyclopedia_set_01.glb`,
      nodes: Array.from({ length: 7 }, (_, i) => `book_encyclopedia_set_01_book${String(i + 1).padStart(2, '0')}`),
    },
    deskLamp: { path: `${MODELS}/desk_lamp_arm_01.glb` },
    /** Tufted black leather: grazing clearcoat sheen over the scanned grain. */
    sofa: { path: `${MODELS}/sofa_02.glb`, physical: { clearcoat: 0.32, clearcoatRoughness: 0.4 } },
    sideTable: { path: `${MODELS}/side_table_01.glb` },
    roundTable: { path: `${MODELS}/coffee_table_round_01.glb` },
    sideboard: { path: `${MODELS}/modern_wooden_cabinet.glb` },
    succulent: { path: `${MODELS}/potted_plant_04.glb`, nodes: ['potted_plant_04_dirt', 'potted_plant_04_plant', 'potted_plant_04_pot'] },
    ceramicPot: { path: `${MODELS}/ceramic_pot.glb` },
    brassVase: { path: `${MODELS}/brass_vase_01.glb` },
    ottoman: { path: `${MODELS}/Ottoman_01.glb`, physical: { sheen: 0.6, sheenRoughness: 0.6 } },
    teaSet: { path: `${MODELS}/tea_set_01.glb` },
    woodenBowl: { path: `${MODELS}/wooden_bowl_02.glb` },
    rockMoss: { path: `${MODELS}/rock_moss_set_01.glb` },
    boulder: { path: `${MODELS}/rock_07.glb` },
    filmProjector: { path: `${MODELS}/filmstrip_projector_8mm.glb` },
    filmCamera: { path: `${MODELS}/vintage_video_camera.glb` },
    /** One object per career step, named like it (`npm run model:museum`). */
    careerObjects: { path: `${MODELS}/career_objects.glb` },
    horse: { path: `${MODELS}/horse_statue_01.glb` },
  },

  /** Default envMapIntensity applied to every loaded glTF material. */
  modelEnvMapIntensity: 1.0,
};
