# Project: Elabdiouail
_llm_extractor v3.0 · 2026-12-14 11:15 · 36 files · ~14,529 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget).

## Overview
**Stack:** Next.js 16, React 19, Three.js, R3F, Zustand
**Files:** jsx 159, js 143, css 41, md 6, json 5, py 3, yaml 1
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`next build` | start=`next start` | lint=`eslint` | fetch-assets=`node scripts/fetch-museum-assets.mjs` | bake:lightmaps=`node scripts/run-lightmap-bake.mjs` | export:shell=`node scripts/export-museum-shell.mjs` · deps: @react-three/drei@10.7.9, @react-three/fiber@9.8.2, @react-three/postprocessing@3.2.2, @react-three/rapier@2.2.0, n8ao@2.1.1, next@16.5.1, postprocessing@6.39.6, react@19.3.1, react-dom@19.3.1, three@0.187.0, zustand@5.1.0 · devDeps: eslint, eslint-config-next

### Front routes
- pages: `/`

## Structure
```
Elabdiouail/
  .github/workflows/ (1 files omitted)
  public/ (6 files omitted)
  scripts/ (8 files omitted)
  src/
    app/
      layout.jsx
      page.jsx [sig]
      globals.css [omitted]
      page.module.css [omitted]
    baking/ (9 files omitted)
    config/
      assets.config.js
      atmosphere.config.js
      audio.config.js
      decor.config.js
      doors.config.js
      gi.config.js
      interaction.config.js
      lighting.config.js
      mood.config.js
      museum.config.js
      player.config.js
      portfolio2d.config.js
      quality.config.js
      scene.config.js
      visitor.config.js
      furniture.config.js [omitted]
    data/ (5 files omitted)
    hooks/ (6 files omitted)
    lib/ (16 files omitted)
    portfolio2d/
      components/ (28 files omitted)
      hooks/ (11 files omitted)
      sections/ (23 files omitted)
      webgl/
        ArtifactModel.jsx [sig]
        … +10 files omitted
      zellige/ (5 files omitted)
      Portfolio2D.jsx [omitted]
      Portfolio2D.module.css [omitted]
      context.js [omitted]
    scene/
      Player/
        CameraController.jsx [sig]
        usePointerLookInput.js [sig]
        … +6 files omitted
      architecture/ (21 files omitted)
      assets/ (2 files omitted)
      atmosphere/ (6 files omitted)
      audio/ (1 files omitted)
      core/ (7 files omitted)
      decor/ (5 files omitted)
      exhibits/
        useCanvasTexture.js [sig]
        useFocusRegistration.js [sig]
        useScreenTexture.js [sig]
        … +18 files omitted
      exterior/ (11 files omitted)
      furniture/ (16 files omitted)
      interactions/
        seatContext.js [sig]
        SeatGaze.jsx [omitted]
        seatRegistry.js [omitted]
      lighting/ (22 files omitted)
      materials/
        usePBRTextureSet.js [sig]
        … +5 files omitted
      postprocessing/ (1 files omitted)
      visibility/ (5 files omitted)
      AtmosphereLayer.jsx [omitted]
      Environment.jsx [omitted]
      Experience.jsx [omitted]
      MuseumScene.jsx [omitted]
    store/
      useGameStore.js [sig]
      useLightingStore.js [sig]
      useMoodStore.js [sig]
      usePhotoStore.js [sig]
      useVisitorStore.js [sig]
    ui/
      Fallback/ (4 files omitted)
      HUD/ (24 files omitted)
      Inspect/
        useFileExists.js [sig]
        useVideoAvailability.js [sig]
        … +11 files omitted
      Loading/ (2 files omitted)
      StartScreen/ (2 files omitted)
    utils/
      normalizeAndGroundModel.js [sig]
      … +8 files omitted
  README.md
  eslint.config.mjs
  next.config.mjs
  … +5 files omitted
```

## Files

### README.md
````md
# Interactive Tech & Engineering Museum — 3D CV & Portfolio

A walkable, photoreal contemporary museum built with **Next.js App Router**, **React Three Fiber**, **Rapier**, **Zustand** and **pure CSS Modules**. Visitors cross a sunlit travertine atrium, read the CV and career timeline in Wing A, watch project demos on museum-grade video walls in Wing B, and rest in a courtyard lounge behind floor-to-ceiling glazing.

**Personalize it in 2 minutes:** see [`PORTFOLIO_SETUP.md`](./PORTFOLIO_SETUP.md) (drop `cv.pdf` and your MP4s, edit `src/data/cv.js` and `src/data/exhibits.js`).

## Floorplan (compact boutique scale, real meters, 1.65 m eye height)

24 × 15 m footprint; wings 8 m wide with 3.8 m ceilings, atrium 4.4 m.

| Zone | Contents |
|---|---|
| Atrium | Recessed skylight with sunbeams and dust motes, reception desk with warm LED toe-kick, backlit oak-slat feature wall, sculpture plinths |
| Wing A — About & Career (warm plaster) | CV header and 6 career plaques as floating frames on pin standoffs with baked drop shadows, skills monolith, reading nook (two armchairs, woven rug, travertine side table, 2700 K lamp) |
| Wing B — Project Cinema (darker, charcoal plaster + oak slats) | 6 screens, each with a track spot and a baked wall-wash pool, leather benches 3 m in front, lit display niches |
| Lounge | Oak-slat soffit with LED reveal, chairs on a rug, glazing onto a zen courtyard |
| Courtyard (5 m deep) | Raked basalt gravel, stepping stones, dark rippling water strip, cedar slat screen, swaying instanced bamboo and ferns, warm uplights |

Three **automatic double sliding glass doors** (fluted tinted glass, bronze pulls, overhead track, sensor LED) join the atrium to the wings and the lounge. They open within 2.8 m (3.2 m when looking at them), glide in 0.65 s, close past 3.8 m, and their leaves are kinematic colliders.

## Controls

`WASD` move · `Shift` sprint · mouse look · `E` / click inspect · `T` guided tour (`←/→`) · `F` FPS & draw calls · `M` ambient sound · `Esc` menu (Ultra / High / Performance presets).

## Rendering & performance design

- **One shadow caster:** the sun (2048² PCF, tight frustum), rendered for 3 frames after load or a preset change, then frozen (`shadowMap.autoUpdate = false`).
- **No spotlights:** track heads are instanced geometry and their light is a baked additive wall-wash decal; only 2 non-shadow PointLights (nook lamp, reception) and at most 2 RectAreaLight portals (none on Performance). Grounding comes from half-res N8AO plus baked contact-shadow decals.
- **No transmission:** glass is a transparent clearcoat material, so the scene is never rendered twice.
- **Instancing & merging:** walls are merged per finish and ceilings into 2 meshes; slats, mullions, track rails/heads, coves, wall-washes, door parts, bamboo and contact shadows are one `InstancedMesh` each. Static meshes freeze their matrices.
- **Triangle budget:** heavy scans are decimated (`simplify` in the fetch script); the courtyard is ~2k triangles; foliage never casts shadows.
- **Video proximity culling:** at most 2 screens (1 on Performance) decode at once — only those within 11 m and in front of the camera; others pause. Missing MP4s show an animated canvas preview.
- **Post:** N8AO → Bloom (threshold 1.15) → SMAA → AgX tone mapping (applied once) → contrast curve → film grain → vignette.
- **Global illumination, two modes:** a zero-extra-pass *Architectural GI* shader (`materials/architecturalGI.js`) darkens wall-floor / wall-ceiling crevices and room corners and tints the lower walls with warm floor bounce. `npm run bake:lightmaps` bakes Blender Cycles multi-bounce lightmaps (`src/baking`, `scripts/bake_lightmaps.py`); when `public/assets/baked/bake-manifest.json` reports a bake, the runtime mounts the baked shell geometry (lightmap UVs on `uv1`), binds `material.lightMap`, dims the real-time fills and skips N8AO on High/Performance. See `PORTFOLIO_SETUP.md` §5.
- **Presets:** pixel ratio 1.5 / 1.25 / 1.0; N8AO half-res with 8 / 6 samples, off on Performance; bloom and grain off on Performance. High is the default. The composer uses `multisampling = 0`.

## Code map

`src/baking` (lightmap registry, exporter, runtime), `src/scene/{architecture,architecture/doors,materials,lighting,exhibits,furniture,exterior,atmosphere,postprocessing,assets,core,Player}`, data in `src/data`, UI in `src/ui`, every tunable in `src/config`. Real CC0 assets from Poly Haven live in `public/assets` (`npm run fetch-assets` re-downloads them via `scripts/fetch-museum-assets.mjs`).

## Development

```bash
npm install
npm run dev
```

Production verification:

```bash
npm run lint
npm run build
```
````

### eslint.config.mjs
```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "public/**",
  ]),
]);

export default eslintConfig;
```

### next.config.mjs
```js
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
};

export default nextConfig;
```

### src/app/layout.jsx
```jsx
import { Geist, Geist_Mono } from 'next/font/google';
import { PROFILE } from '@/data/cv';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: `${PROFILE.name} — Interactive Engineering Museum | 3D Portfolio`,
  description:
    'Walk through a photoreal contemporary museum: career timeline, CV and video exhibits of full-stack and real-time 3D engineering projects.',
  keywords: [
    '3D Portfolio',
    'Full-Stack Developer',
    'Next.js',
    'React Three Fiber',
    'Three.js',
    'WebGL',
    PROFILE.name,
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — Interactive Engineering Museum`,
    description:
      'Step inside a sunlit travertine-and-concrete museum where engineering projects play on museum-grade video walls.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} — Interactive Engineering Museum`,
    description:
      'Explorable first-person 3D portfolio built with Next.js App Router and React Three Fiber.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f4f1ea',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### src/app/page.jsx · signatures only
```jsx
'use client';

import dynamic from 'next/dynamic';
import { SceneErrorBoundary } from '@/ui/Fallback/SceneErrorBoundary';
import { ProjectsList } from '@/ui/Fallback/ProjectsList';
import { HUD } from '@/ui/HUD/HUD';
import { StartScreen } from '@/ui/StartScreen/StartScreen';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useModeRouting } from '@/portfolio2d/hooks/useModeRouting';
import { useGameStore } from '@/store/useGameStore';
import styles from './page.module.css';

const Experience = dynamic(() => import('@/scene/Experience'), { ssr: false });
const Portfolio2D = dynamic(() => import('@/portfolio2d/Portfolio2D'), { ssr: false });

export default function GalleryPage() { … }
```

### src/config/assets.config.js
```js
const TEX = '/assets/textures';
const MODELS = '/assets/models';

const pbrSet = (id, res, albedoMean = null) => ({
  albedoMean,
  map: `${TEX}/${id}/${id}_diff_${res}.jpg`,
  normalMap: `${TEX}/${id}/${id}_nor_gl_${res}.jpg`,
  arm: `${TEX}/${id}/${id}_arm_${res}.jpg`,
});

export const ASSETS_CONFIG = {
  dracoDecoderPath: '/draco/',
  hdri: '/assets/hdri/kloofendal_43d_clear_2k.hdr',

  textures: {
    floorStone: pbrSet('marble_01', '2k', [0.442, 0.337, 0.194]),
    concrete: pbrSet('concrete_wall_008', '2k', [0.265, 0.236, 0.161]),
    plaster: pbrSet('white_plaster_02', '1k', [0.27, 0.244, 0.197]),
    oak: pbrSet('oak_veneer_01', '1k', [0.358, 0.21, 0.097]),
    leather: pbrSet('brown_leather', '1k', [0.082, 0.027, 0.005]),
  },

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
  },

  modelEnvMapIntensity: 1.0,
};
```

### src/config/atmosphere.config.js
```js
export const ATMOSPHERE = {
  sky: {
    radius: 220,
    zenith: '#5f86b8',
    horizon: '#f2d6ae',
    ground: '#8f7b66',
    sunColor: '#ffd59a',
    sunGlow: 0.6,
  },

  wind: {
    strength: 0.06,
    speed: 1.1,
    rampHeight: 2.6,
  },

  courtyard: {
    gravel: { base: '#3b3835', speck: ['#58534d', '#26231f', '#6b655d'], rakePitch: 0.09, tile: 2.4, textureSize: 512, roughness: 0.95, bumpScale: 1.6 },
    water: { color: '#0e1417', roughness: 0.04, envMapIntensity: 1.1, fresnel: [0.35, 1.9], slab: [0.9, 0.12, 0.55], slabColor: '#d9ccb4', rippleTile: 2.8, rippleSpeed: [0.012, 0.007], normalScale: 0.12, coping: 0.12 },
    stoneColor: '#cdbb9b',
    copingColor: '#34302c',
    crownColors: ['#2f4a26', '#3b5a2c', '#263d20'],
    fenceJitter: 0.12,
    wallColor: '#d9c4a5',
    cedarColor: '#8a5634',
    bamboo: { heights: [3.0, 4.3], radius: 0.022, culmColor: '#7b8a4a', leafColor: '#5d7a35', cardsPerCulm: 4, cardSize: [0.9, 1.1], textureSize: 256 },
    fern: { fronds: 9, length: 0.75, width: 0.32, color: '#4f6d2e' },
    uplight: { color: '#ffc27a', width: 1.6, height: 3.2, opacity: 0.32, lensRadius: 0.06, lensIntensity: 3 },
  },

  sound: {
    masterGain: 0.18,
    noiseGain: 0.5,
    noiseCutoff: 520,
    padGain: 0.08,
    padFrequencies: [110, 138.59, 164.81, 207.65],
    breathSeconds: 9,
    fadeSeconds: 1.6,
  },
};
```

### src/config/audio.config.js
```js
export const AUDIO_CONFIG = {
  reverb: { seconds: 1.9, decay: 3.2, wet: { atrium: 0.32, wingA: 0.26, lounge: 0.2, wingB: 0.08 }, lambda: 2 },

  footsteps: {
    gain: 0.5,
    sprintBoost: 1.25,
    woodAreas: [],
    surfaces: {
      limestone_tile: { heel: 130, click: 2600, clickQ: 1.4, body: 0.55, clickGain: 0.6, decay: 0.07, send: 1 },
      cinema_rug: { heel: 90, click: 520, clickQ: 0.7, body: 0.35, clickGain: 0.25, decay: 0.11, send: 0.15 },
      rug: { heel: 100, click: 700, clickQ: 0.7, body: 0.4, clickGain: 0.3, decay: 0.1, send: 0.3 },
      wood_deck: { heel: 170, click: 950, clickQ: 3, body: 0.7, clickGain: 0.45, decay: 0.12, send: 0.7 },
    },
  },

  foley: {
    creak: { gain: 0.22, seconds: 0.45, grains: 7, band: [380, 1400] },
    click: { gain: 0.14, freq: 3200, seconds: 0.03 },
  },

  ambience: {
    lambda: 1.5,
    cinemaHum: { gain: 0.05, freqs: [55, 110.4, 164.6], zones: ['wingB'] },
    courtyard: {
      position: [0, 1.6, -7.6],
      windGain: 0.16,
      windCutoff: 650,
      birdGain: 0.05,
      birdEvery: [2.5, 7],
      zones: { lounge: 1, atrium: 0.35 },
      seatedBoost: 1.8,
      refDistance: 2.5,
    },
    cinemaSeatFocus: 1.6,
  },
};
```

### src/config/decor.config.js
```js
export const DECOR = {
  sign: {
    w: 1.5, h: 0.36, depth: 0.03, standoff: 0.03, y: 3.22, canvasWidth: 1500,
    plate: '#2b2622', text: '#f1e8d8', accent: '#c29a62', meta: '#b9ab95', emissive: 0.32,
    metalness: 0.55, roughness: 0.42,
  },
  signs: [
    { key: 'toWingA', wall: 'atriumWest', along: 4.9, side: 1, tag: 'Wing A', title: 'About & Career', meta: 'Biography · Timeline · Skills' },
    { key: 'toWingB', wall: 'atriumEast', along: 4.9, side: -1, tag: 'Wing B', title: 'Project Cinema', meta: 'Six video exhibits' },
    { key: 'toLounge', wall: 'atriumNorth', along: 0, side: 1, tag: 'Lounge', title: 'Courtyard View', meta: 'Zen garden · Reading' },
    { key: 'fromWingA', wall: 'atriumWest', along: 4.9, side: -1, tag: 'Atrium', title: 'Reception', meta: 'Entrance · Guided tour' },
    { key: 'fromWingB', wall: 'atriumEast', along: 4.9, side: 1, tag: 'Atrium', title: 'Reception', meta: 'Entrance · Guided tour' },
    { key: 'fromLounge', wall: 'atriumNorth', along: 0, side: -1, tag: 'Atrium', title: 'Reception', meta: 'Entrance · Guided tour' },
  ],

  frame: { depth: 0.035, border: 0.028, mat: 0.08, standoff: 0.02, canvasWidth: 900, matColor: '#f4efe6' },
  frameFinishes: {
    oak: { color: '#8a6440', metalness: 0, roughness: 0.55 },
    black: { color: '#1f1d1b', metalness: 0.4, roughness: 0.45 },
    brass: { color: '#a98550', metalness: 0.85, roughness: 0.32 },
  },
  artworks: [
    { key: 'artWingA', wall: 'loungeWest', along: -3.0, side: -1, y: 1.8, w: 1.75, h: 1.2, finish: 'oak', style: 'arches', palette: ['#efe6d6', '#c2643c', '#d9a35c', '#3f5a54'] },
    { key: 'artLounge', wall: 'loungeEast', along: -2.6, side: -1, y: 1.78, w: 0.95, h: 1.25, finish: 'black', style: 'sun', palette: ['#ece2d0', '#b8553a', '#2f4b5a', '#d6b07a'] },
    { key: 'artNook', wall: 'southA', along: -10.2, side: -1, y: 1.95, w: 1.1, h: 0.8, finish: 'brass', style: 'bands', palette: ['#f0e8da', '#8f4a32', '#c99a5b', '#2c3a44'] },
    { key: 'artAtriumW', wall: 'atriumWest', along: 6.95, side: 1, y: 1.7, w: 0.8, h: 1.05, finish: 'black', style: 'blocks', palette: ['#efe7d9', '#1e3a5f', '#c8783f', '#e1c38f'] },
    { key: 'artAtriumE', wall: 'atriumEast', along: 6.95, side: -1, y: 1.7, w: 0.8, h: 1.05, finish: 'black', style: 'arches', palette: ['#ede4d3', '#2f5a4a', '#c79a54', '#a24a32'] },
    { key: 'artWingASouth', wall: 'southA', along: -6.6, side: -1, y: 1.7, w: 0.85, h: 1.1, finish: 'oak', style: 'sun', palette: ['#f1e9dc', '#d08a3a', '#5a3a2c', '#9fb2a4'] },
  ],
};
```

### src/config/doors.config.js
```js
export const DOORS_CONFIG = {
  openRadius: 2.8,
  lookRadius: 3.2,
  lookDot: 0.6,
  closeRadius: 3.8,
  lookAhead: 3.0,
  glideSeconds: 0.65,

  leaf: { thickness: 0.04, stile: 0.045, muntin: 0.022, muntinHeights: [0.36, 0.68], band: [0.45, 0.49], overlap: 0.03, gapToWall: 0.035, handleLength: 0.62, handleRadius: 0.012, handleStandoff: 0.05, handleY: 1.05 },
  frame: { jamb: 0.07, casingDepthExtra: 0.03, threshold: 0.006, casing: 0.06, casingProud: 0.015 },
  track: { height: 0.09, depth: 0.07, overhang: 0.25, carriage: [0.12, 0.04, 0.03] },
  sensor: { size: [0.22, 0.035, 0.03], led: 0.012 },

  colors: {
    metal: '#1b1a18',
    bronze: '#a88a5c',
    glass: '#e6eeec',
    band: '#eef0ee',
    ledClosed: '#ffb347',
    ledOpen: '#3ddc97',
  },
  glass: { opacity: 0.08, roughness: 0.03, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.9 },
  frosted: {
    color: '#edf3f2',
    opacity: 0.48,
    roughness: 0.34,
    metalness: 0.05,
    envMapIntensity: 1.25,
    noiseSize: 128,
    noiseRepeat: 3,
    noiseScale: 0.18,
  },
  band: { opacity: 0.22, roughness: 0.45, flutePitch: 0.022, normalScale: 0.35 },

  sound: { gain: 0.12, seconds: 0.7, hiss: [900, 2600], hum: 96 },
};
```

### src/config/gi.config.js
```js
export const GI_CONFIG = {
  procedural: {
    floorReach: 0.45,
    ceilingReach: 0.55,
    cornerReach: 0.6,
    strength: 0.55,
    directShare: 0.3,
    bounceColor: [1.0, 0.86, 0.7],
    bounceStrength: 0.16,
    planeEpsilon: [0.006, 0.03],
  },

  bake: {
    resolution: 2048,
    samples: 128,
    units: { sun: 1.1, area: 18, spot: 160, point: 55, led: 6 },
    sky: { airDensity: 1.0, dustDensity: 1.2, ozoneDensity: 1.0, strength: 0.35 },
    spot: { angleDeg: 38, blend: 0.65, color: '#ffd2a1' },
    led: { color: '#ffc98e', height: 0.04 },
  },

  baked: {
    manifestUrl: '/assets/baked/bake-manifest.json',
    shellVersion: 2,
    lightMapIntensity: 0.42,
    fillScale: { hemisphere: 0.3, portals: 0.3, environment: 0.8, sun: 1.0 },
    disableAOOn: ['high', 'performance'],
  },
};
```

### src/config/interaction.config.js
```js
export const INTERACTION_CONFIG = {
  focusDistance: 6.5,
  raycastIntervalMs: 100,

  frameEmissiveIdle: 0.0,
  frameEmissiveFocused: 0.62,
  emissiveLerpSpeed: 7.5,
  spotlightLerpSpeed: 6.5,

  video: {
    playDistance: 11,
    facingDot: 0.1,
    checkIntervalMs: 250,
    probeTimeoutMs: 4000,
  },

  cv: {
    pdfUrl: '/cv/cv.pdf',
  },

  tour: {
    positionDampLambda: 3.6,
    targetDampLambda: 4.8,
    viewDistance: { project: 3.7, timeline: 2.4, cvHeader: 5.0, skills: 2.6, about: 3.0 },
    cameraHeight: 1.65,
  },

  keys: {
    forward: ['KeyW', 'ArrowUp'],
    backward: ['KeyS', 'ArrowDown'],
    left: ['KeyA', 'ArrowLeft'],
    right: ['KeyD', 'ArrowRight'],
    sprint: ['ShiftLeft', 'ShiftRight'],
    jump: ['Space'],
    interact: ['KeyE'],
    tourToggle: ['KeyT'],
    pause: ['Escape'],
    tourPrev: ['ArrowLeft'],
    tourNext: ['ArrowRight'],
    perfToggle: ['KeyF'],
    soundToggle: ['KeyM'],
    moodToggle: ['KeyL'],
    photoToggle: ['KeyP'],
  },
};
```

### src/config/lighting.config.js
```js
const SUN_DIRECTION = [-0.42, 1, 0.5];

export const LIGHTING_CONFIG = {
  renderer: {
    exposure: 1.1,
  },

  environment: {
    intensity: 0.48,
    rotationY: 2.4,
  },

  fill: {
    hemisphereIntensity: 0.4,
    hemisphereSky: '#ffeedd',
    hemisphereGround: '#c9a77c',
  },

  sun: {
    color: '#ffd7a3',
    intensity: 4.4,
    direction: SUN_DIRECTION,
    distance: 40,
    target: [0, 0, 0],
    shadowBounds: { min: [-12.4, -0.1, -12.8], max: [12.4, 5.2, 8.4] },
    shadowMargin: 0.3,
    shadowBias: -0.00035,
    shadowNormalBias: 0.03,
  },

  portals: {
    color: '#eef3ff',
    panels: [
      { key: 'skylight', pos: [-0.6, 4.95, 5.0], normal: [0, -1, 0], size: [4, 3.2], intensity: 2.6, tier: 'high' },
      { key: 'glazing', pos: [0, 1.9, -6.8], normal: [0, 0, 1], size: [8, 3.6], intensity: 1.8, tier: 'ultra' },
      { key: 'floorBounce', pos: [-0.6, 0.06, 4.9], normal: [0, 1, 0], size: [3.2, 2.6], intensity: 1.1, color: '#ffcf9a', tier: 'high' },
    ],
  },

  track: {
    standoff: 1.15,
    headDrop: 0.16,
    railInset: 0.5,
    railWidth: 0.04,
    railHeight: 0.035,
    headRadius: 0.042,
    headLength: 0.16,
    color: '#141518',
    lensColor: '#ffd9ae',
    lensEmissive: 3.2,
  },

  wallWash: {
    color: '#fff1dc',
    opacity: 0.26,
    textureSize: 256,
    sizes: {
      project: { w: 3.6, h: 3.4, offsetY: 0.35 },
      cvHeader: { w: 6.4, h: 2.6, offsetY: 0.0 },
      timeline: { w: 1.9, h: 3.3, offsetY: 0.5 },
      art: { pad: 0.9, h: 2.6, offsetY: 0.45 },
    },
  },

  cove: { color: '#ffc78a', intensity: 3.2, featureGlow: { opacity: 0.6, textureSize: 128 } },

  practicals: {
    nookLamp: { color: '#ffb36b', intensity: 5.5, distance: 4.5, decay: 2 },
    reception: { color: '#ffca91', intensity: 2.4, distance: 4.2, decay: 2, pos: [0, 2.3, 4.6] },
  },

  sunbeams: {
    color: '#ffe6c2',
    opacity: 0.05,
    fresnelPower: 1.6,
    direction: SUN_DIRECTION,
    beams: [
      { top: [-1.6, 5.0, 4.2], length: 5.8, radiusTop: 0.8, radiusBottom: 1.2 },
      { top: [0.5, 5.0, 5.9], length: 5.8, radiusTop: 0.75, radiusBottom: 1.1 },
    ],
  },

  dust: {
    color: '#ffe8c0',
    size: 0.02,
    opacity: 0.55,
    driftSpeed: 0.06,
    driftAmplitude: 0.3,
    volumes: [
      { center: [0.4, 2.3, 3.6], size: [4.0, 4.0, 4.0] },
      { center: [0, 1.8, -9.4], size: [7.0, 3.2, 3.0] },
    ],
  },

  adaptation: {
    zones: { atrium: 1.0, lounge: 0.94, wingA: 1.02, wingB: 1.18 },
    apertures: [{ zone: 'lounge', dir: [0, 0, -1], factor: 0.84, sharpness: 2.5 }],
    seated: { cinema: 1.08, courtyard: 0.92 },
    rateToBright: 2.4,
    rateToDark: 0.8,
  },

  screenBounce: { intensity: 1.6, offset: 0.7, sampleMs: 220, minLevel: 0.12, cinemaBoost: 1.5 },

  probes: { zones: ['atrium', 'lounge', 'wingA'], resolution: 128, height: 1.6, near: 0.05, far: 40, intensity: 0.8, zoneIntensity: { lounge: 0.55 }, fadeSeconds: 0.45, tier: 'high' },

  sconces: {
    mounts: [
      ['east', 1.6, -1], ['east', -4.4, -1],
      ['loungeEast', -0.9, 1],
      ['northB', 5.5, 1], ['northB', 10.6, 1],
      ['southB', 6.2, -1], ['southB', 11.0, -1],
    ],
    y: 2.05,
    radius: 0.045,
    height: 0.3,
    standoff: 0.06,
    bodyColor: '#6a5236',
    slotColor: '#ffcf96',
    slotIntensity: 3.2,
    wash: { w: 0.85, h: 1.35, gap: 0.02, color: '#ffc98e', opacity: 0.34, textureSize: 128 },
  },
};
```

### src/config/mood.config.js
```js
export const MOOD_CONFIG = {
  order: ['morning', 'golden', 'night'],
  defaultMood: 'golden',
  crossfadeSeconds: 1.2,
  storageKey: 'museum-mood',
  moods: {
    morning: {
      label: 'Morning',
      sunDirection: [0.35, 1.25, 0.55],
      sunColor: '#fff4e6',
      sunK: 0.9,
      sky: { zenith: '#4f86c9', horizon: '#dfe9f1', ground: '#8f8576', sunColor: '#fff3df', sunGlow: 0.35 },
      exposureK: 0.95,
      envK: 1.1,
      hemiK: 1.15,
      glow: 0.0,
    },
    golden: {
      label: 'Golden Hour',
      sunDirection: [-0.42, 1, 0.5],
      sunColor: '#ffd7a3',
      sunK: 1.0,
      sky: { zenith: '#5f86b8', horizon: '#f2d6ae', ground: '#8f7b66', sunColor: '#ffd59a', sunGlow: 0.6 },
      exposureK: 1.0,
      envK: 1.0,
      hemiK: 1.0,
      glow: 0.25,
    },
    night: {
      label: 'Night Museum',
      sunDirection: [-0.6, 0.45, 0.4],
      sunColor: '#8fa6d6',
      sunK: 0.06,
      sky: { zenith: '#0b1426', horizon: '#2b3550', ground: '#1a1a1f', sunColor: '#9fb3e0', sunGlow: 0.05 },
      exposureK: 1.55,
      envK: 0.5,
      hemiK: 0.6,
      glow: 1.0,
    },
  },
  glowBoost: { wallWash: 0.35, cove: 1.4, sconce: 0.9, uplight: 1.6 },
};
```

### src/config/museum.config.js
```js
const T = 0.3;
const WING_H = 3.8;
const ATRIUM_H = 4.4;

const DOOR = { height: 2.7, frame: 0.05 };
const doorOpening = (center, width) => ({
  from: center - width / 2 - DOOR.frame,
  to: center + width / 2 + DOOR.frame,
  top: DOOR.height + DOOR.frame,
});

export const MUSEUM = {
  wallThickness: T,
  wingHeight: WING_H,
  atriumHeight: ATRIUM_H,
  reveal: { height: 0.06, depth: 0.018 },
  ceilingThickness: 0.3,

  bounds: { minX: -12, maxX: 12, minZ: -7, maxZ: 8 },

  zones: {
    atrium: { x: [-4, 4], z: [0, 8], h: ATRIUM_H, ceiling: 'light' },
    lounge: { x: [-4, 4], z: [-7, 0], h: WING_H, ceiling: 'light' },
    wingA: { x: [-12, -4], z: [-7, 8], h: WING_H, ceiling: 'light' },
    wingB: { x: [4, 12], z: [-7, 8], h: WING_H, ceiling: 'dark' },
  },

  door: DOOR,
  culling: { portalDepth: 0.4, holdFrames: 4, samples: [5, 3] },
  inlays: {
    width: 0.012, gap: 0.05, height: 0.002, color: '#b8935a',
    runs: [
      { axis: 'x', at: 4.9, from: -10.6, to: 5.35 },
      { axis: 'z', at: 0, from: 3.85, to: 4.9 },
    ],
  },
  doors: [
    { id: 'door-wing-a', wall: 'atriumWest', center: 4.9, width: 1.8, side: 1 },
    { id: 'door-wing-b', wall: 'atriumEast', center: 4.9, width: 1.8, side: -1 },
    { id: 'door-lounge', wall: 'atriumNorth', center: 0, width: 2.2, side: 1 },
  ],

  walls: [
    { id: 'west', axis: 'z', at: -12, from: -7, to: 8, h: WING_H, finish: 'plaster' },
    { id: 'east', axis: 'z', at: 12, from: -7, to: 8, h: WING_H, finish: 'charcoal' },
    { id: 'northA', axis: 'x', at: -7, from: -12, to: -4, h: WING_H, finish: 'plaster' },
    { id: 'northB', axis: 'x', at: -7, from: 4, to: 12, h: WING_H, finish: 'charcoal' },
    { id: 'southA', axis: 'x', at: 8, from: -12, to: -4, h: WING_H, finish: 'plaster' },
    { id: 'southB', axis: 'x', at: 8, from: 4, to: 12, h: WING_H, finish: 'charcoal' },
    { id: 'southAtrium', axis: 'x', at: 8, from: -4, to: 4, h: ATRIUM_H, finish: 'concrete' },
    {
      id: 'atriumWest', axis: 'z', at: -4, from: 0, to: 8, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [doorOpening(4.9, 1.8)],
    },
    {
      id: 'atriumEast', axis: 'z', at: 4, from: 0, to: 8, h: ATRIUM_H, finish: { pos: 'charcoal', neg: 'concrete' },
      openings: [doorOpening(4.9, 1.8)],
    },
    { id: 'loungeWest', axis: 'z', at: -4, from: -7, to: 0, h: WING_H, finish: 'plaster' },
    { id: 'loungeEast', axis: 'z', at: 4, from: -7, to: 0, h: WING_H, finish: { pos: 'charcoal', neg: 'plaster' } },
    {
      id: 'atriumNorth', axis: 'x', at: 0, from: -4, to: 4, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [doorOpening(0, 2.2)],
    },
  ],

  glazing: { z: -7, from: -4, to: 4, h: WING_H, mullionSpacing: 2, mullion: 0.06, frameDepth: 0.12 },

  skylight: { x: [-2.6, 1.4], z: [3.4, 6.6], wellDepth: 0.6, baffles: { pitch: 0.32, depth: 0.34, thickness: 0.025 } },

  ceilingDetail: {
    gap: { width: 0.05, depth: 0.006, color: '#191715' },
    vents: [],
    vent: { width: 0.08, color: '#4b4742', frame: '#d8d2c8' },
  },

  loungeSoffit: { x: [-3.5, 3.5], z: [-6.5, -0.5], drop: 0.28, slat: 0.045, gap: 0.065, depth: 0.1 },

  featureWall: { w: 6.4, h: 3.5, standoff: 0.12, slat: 0.05, gap: 0.05, depth: 0.06 },

  courtyard: {
    x: [-7.6, 7.6],
    z: [-12.6, -7.15],
    groundY: -0.06,
    wallHeight: 3.4,
    water: { x: [-4.3, 4.3], z: [-9.85, -7.35], y: -0.03 },
    fence: { z: -12.25, y: [0.25, 3.05], slat: 0.09, gap: 0.035, depth: 0.04 },
    steppingStones: [
      [0.75, -10.55, 0.15], [1.35, -11.35, -0.1],
    ],
    poolSlabs: [
      [-0.95, -7.95, 0.06], [-0.4, -8.75, -0.08], [0.2, -9.55, 0.05],
    ],
    rocks: [
      ['boulder', -5.4, -9.0, 0.55, 0.4],
      ['rockMoss', -3.4, -10.5, 0.35, 1.2],
      ['boulder', 4.9, -10.9, 0.45, 2.1],
      ['rockMoss', 2.6, -10.2, 0.3, 0.3],
    ],
    featureTree: { slot: 'plantBushy', pos: [-1.9, -11.0], height: 2.7, rotY: 0.8, planter: 'stone' },
    bamboo: [
      { center: [-5.6, -11.3], count: 9, radius: 0.85 },
      { center: [-2.6, -11.7], count: 6, radius: 0.6 },
      { center: [3.4, -11.5], count: 8, radius: 0.75 },
      { center: [6.2, -10.4], count: 6, radius: 0.6 },
    ],
    ferns: [[-3.6, -10.2], [2.0, -11.9], [5.0, -9.4], [-6.4, -9.2]],
    pergola: { x: [-4.3, 4.3], z: [-10.2, -7.2], y: 3.25, beam: [0.09, 0.2], slat: [0.05, 0.11], slatPitch: 0.3, posts: [[-4.3, -10.2], [4.3, -10.2]] },
    crowns: { count: 16, z: [-13.6, -15.8], y: [3.7, 5.4], radius: [0.9, 1.7], x: [-8.5, 8.5] },
  },
};
```

### src/config/player.config.js
```js
export const PLAYER_CONFIG = {
  spawnPosition: [0, 0.88, 7.0],
  initialYaw: 0,
  initialPitch: -0.03,

  teleports: {
    lobby: { label: 'Lobby & Reception', pos: [0, 0.86, 6.6], yaw: 0, pitch: -0.03 },
    career: { label: 'Career & Skills Wing', pos: [-6.2, 0.86, 3.2], yaw: 0.9, pitch: 0 },
    courtyard: { label: 'Courtyard Lounge', pos: [0, 0.86, -2.2], yaw: 0, pitch: -0.02 },
    cinema: { label: 'Project Cinema', pos: [6.6, 0.86, 6.4], yaw: -0.7, pitch: -0.02 },
  },
  viewPresets: {
    entrance: { pos: [0, 0.86, 7.0], yaw: 0, pitch: -0.03 },
    feature: { pos: [0.4, 0.86, 1.6], yaw: Math.PI, pitch: 0.02 },
    doors: { pos: [0.2, 0.86, 6.8], yaw: -1.1, pitch: -0.02 },
    cv: { pos: [-5.4, 0.86, 4.6], yaw: 0.6, pitch: 0.0 },
    nook: { pos: [-7.2, 0.86, 4.6], yaw: 2.2, pitch: -0.08 },
    cinema: { pos: [5.4, 0.86, 6.2], yaw: -0.62, pitch: -0.02 },
    lounge: { pos: [1.1, 0.86, -1.1], yaw: 0.06, pitch: -0.02 },
    courtyard: { pos: [0.3, 0.86, -5.7], yaw: 0, pitch: 0.02 },
    sofas: { pos: [5.0, 0.86, -5.9], yaw: -2.35, pitch: -0.08 },
    wingA: { pos: [-10.6, 0.86, -5.6], yaw: -2.0, pitch: -0.05 },
    signs: { pos: [0.6, 0.86, 6.6], yaw: 1.15, pitch: 0.14 },
    seatCinema: { pos: [8.0, 0.86, -1.4], yaw: -Math.PI / 2, pitch: -0.75 },
    cinemaTable: { pos: [8.9, 0.86, 1.3], yaw: -Math.PI / 2, pitch: -0.95 },
    seatLounge: { pos: [-1.0, 0.86, -3.1], yaw: 0.26, pitch: -0.6 },
    cinemaWest: { pos: [8.6, 0.86, 0.6], yaw: Math.PI / 2 - 0.25, pitch: 0.02 },
  },

  walkSpeed: 3.6,
  sprintSpeed: 6.4,
  movementAccelLambda: 11.5,
  movementDecelLambda: 14.0,
  jumpVelocity: 4.4,
  groundedThreshold: 0.14,

  capsuleHalfHeight: 0.52,
  capsuleRadius: 0.32,
  eyeHeightOffset: 0.82,
  standingBodyY: 0.86,

  headBobFrequency: 7.8,
  headBobAmplitude: 0.022,
  headBobSwayAmplitude: 0.012,
  lookDampLambda: 26.0,

  mass: 1,
  linearDamping: 0,
  friction: 0,
  restitution: 0,
  gravity: [0, -15, 0],

  mouseSensitivity: 0.0019,
  minPitch: -Math.PI * 0.44,
  maxPitch: Math.PI * 0.44,
};
```

### src/config/portfolio2d.config.js
```js
export const PORTFOLIO2D_CONFIG = {
  routing: { modeParam: 'mode', exhibitParam: 'exhibit', narrowMaxWidth: 900 },

  sections: [
    { id: 'atrium', label: 'Atrium' },
    { id: 'about', label: 'About' },
    { id: 'exhibits', label: 'Exhibits' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  moods: {
    morning: {
      '--p2-bg': '#f4f1ea', '--p2-bg-deep': '#ebe5d8', '--p2-surface': '#fcfbf8',
      '--p2-glass': 'rgba(252, 251, 248, 0.82)', '--p2-ink': '#17191c', '--p2-ink-2': '#4a5058',
      '--p2-ink-3': '#737a84', '--p2-line': 'rgba(23, 25, 28, 0.12)', '--p2-line-strong': 'rgba(23, 25, 28, 0.26)',
      '--p2-blue': '#1e3a8a', '--p2-emerald': '#047857', '--p2-brass': '#b8935a',
      '--p2-glow': 'rgba(30, 58, 138, 0.16)', '--p2-shadow': '0 24px 60px rgba(20, 23, 28, 0.09)',
      '--p2-on-accent': '#fcfbf8',
    },
    golden: {
      '--p2-bg': '#f3eadb', '--p2-bg-deep': '#eadcc4', '--p2-surface': '#fbf5ea',
      '--p2-glass': 'rgba(251, 245, 234, 0.8)', '--p2-ink': '#1d1914', '--p2-ink-2': '#54493c',
      '--p2-ink-3': '#81725f', '--p2-line': 'rgba(60, 40, 20, 0.14)', '--p2-line-strong': 'rgba(60, 40, 20, 0.28)',
      '--p2-blue': '#1e3a8a', '--p2-emerald': '#0f6b4f', '--p2-brass': '#b8823f',
      '--p2-glow': 'rgba(196, 140, 66, 0.22)', '--p2-shadow': '0 24px 60px rgba(90, 58, 20, 0.13)',
      '--p2-on-accent': '#fbf5ea',
    },
    night: {
      '--p2-bg': '#121316', '--p2-bg-deep': '#0d0e10', '--p2-surface': '#1b1d22',
      '--p2-glass': 'rgba(27, 29, 34, 0.78)', '--p2-ink': '#ede7dc', '--p2-ink-2': '#b9b1a4',
      '--p2-ink-3': '#8a8378', '--p2-line': 'rgba(237, 231, 220, 0.12)', '--p2-line-strong': 'rgba(237, 231, 220, 0.26)',
      '--p2-blue': '#8ea6ec', '--p2-emerald': '#3cb98f', '--p2-brass': '#dfb466',
      '--p2-glow': 'rgba(223, 180, 102, 0.2)', '--p2-shadow': '0 24px 70px rgba(0, 0, 0, 0.45)',
      '--p2-on-accent': '#121316',
    },
  },

  motion: {
    entranceMs: 650, entranceSessionKey: 'p2-entrance-seen',
    wipeMs: 720, revealThreshold: 0.14,
    paletteHotkey: 'k', toastMs: 2200, decodeMs: 360, decodeGlyphs: '◇◆✦✧+×/\\|=#',
  },

  hover: {
    magnetStrength: 0.32,
    tiltMaxDeg: 7, tiltPerspective: 1000,
    cursorLerp: 0.18,
    previewDelayMs: 140,
  },

  zellige: {
    khatamPoints: 8, sixteenInner: 0.78,
    friezeTile: 28, sebkaCell: 46, strokeWidth: 1,
  },

  arch: { spring: 0.42, segments: 28 },

  telemetry: { coords: '34.68°N · 1.91°W', timeZone: 'Africa/Casablanca' },

  metrics: [
    { value: 100, suffix: 'k+', label: 'records per ETL run' },
    { value: 7, suffix: '+', label: 'production platforms' },
    { value: 70, suffix: '', label: 'table clinic migration' },
    { value: 6, suffix: '', label: 'flagship exhibits' },
  ],

  track: { maxSkewDeg: 4, skewPerPx: 0.12, skewDamp: 0.18, cardWidth: 'min(78vw, 520px)' },

  skills: {
    nodes: [[33, 25], [83, 25], [17, 75], [67, 75]],
    links: [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3]],
  },

  contact: { nameMin: 2, messageMin: 20, messageMax: 2000, subjectPrefix: 'Portfolio — ' },

  timelineFilters: {
    All: null,
    Experience: ['Experience', 'Current', 'Internship', 'Milestone'],
    Education: ['Education'],
  },

  webgl: {
    maxDpr: 1.5,
    hero: {
      tiles: 16, ringRadius: 1.32, ringTube: 0.012, bevel: 0.035, depth: 0.09,
      tiltMax: 0.35, damp: 4, spin: 0.08, fov: 34, cameraZ: 5.2,
      colors: { blue: '#1e3a8a', emerald: '#047857', travertine: '#f1ebe0', brass: '#b8935a' },
      brassGlow: { morning: 0, golden: 0.12, night: 0.55 },
      envIntensity: { morning: 1.0, golden: 1.1, night: 0.45 },
    },
    relief: { cols: 36, rows: 6, tile: 0.22, gap: 0.018, waveHeight: 0.07, radius: 1.1, damp: 6 },
    artifact: { slot: 'bust', height: 1.6, spinPerScroll: 3.2, idleSpin: 0.12 },
  },
};
```

### src/config/quality.config.js
```js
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

export const QUALITY_TIERS = ['performance', 'high', 'ultra'];

export const QUALITY_CONFIG = {
  defaultPreset: 'high',
  storageKey: 'museum-quality-preset',
  degradedDpr: 1,
  shadowBakeFrames: 3,
  auto: { enabled: true, stepAfterDeclines: 2, cooldownMs: 6000, monitorMs: 250, iterations: 12 },
};

export function tierIncluded(presetTier, featureTier) {
  return QUALITY_TIERS.indexOf(presetTier) >= QUALITY_TIERS.indexOf(featureTier);
}
```

### src/config/scene.config.js
```js
export const SCENE_CONFIG = {
  cameraFov: 52,
  cameraNear: 0.08,
  cameraFar: 260,

  fog: { color: '#efe2cf', density: 0.006 },

  albedoCap: '#e2e0da',

  colors: {
    plaster: '#e2d8c6',
    concrete: '#d2b893',
    charcoal: '#3a332d',
    floorStone: '#cfbc9c',
    oak: '#b98352',
    leather: '#3b2b21',
    steel: '#1d1f23',
    frame: '#8a7458',
    reveal: '#26241f',
    ceiling: '#e2ddd4',
    ceilingDark: '#2e2925',
    accentBlue: '#1E3A8A',
    accentEmerald: '#047857',
    trunk: '#5b4b3d',
  },

  materials: {
    floor: { tile: 3.2, roughness: 0.42, roughnessRange: [0.34, 0.46], jointRoughness: 0.86, normalScale: 0.3, envMapIntensity: 0.95, joint: [1.2, 0.6], jointWidth: 0.004, jointDarken: 0.55, tileVariation: 0.06 },
    plaster: { tile: 2.6, roughness: 0.96, normalScale: 0.15 },
    concrete: { tile: 3.2, roughness: 0.88, normalScale: 0.5 },
    charcoal: { tile: 2.2, roughness: 0.92, normalScale: 0.35, envMapIntensity: 0.55 },
    oak: { tile: 1.4, roughness: 0.58, normalScale: 0.5, toneRange: [0.84, 1.06] },
    felt: { color: '#1c1a18', roughness: 1 },
    leather: { tile: 0.9, roughness: 0.62, normalScale: 0.7 },
    steel: { metalness: 0.85, roughness: 0.34 },
    frame: { metalness: 0.75, roughness: 0.32 },
    ceiling: { envMapIntensity: 0.18, normalScale: 0.08, bounce: '#f4ecdf', bounceIntensity: 0.14, bounceDark: '#1c1814' },
    glass: {
      color: '#eef5fb',
      transparent: true,
      opacity: 0.07,
      roughness: 0.03,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.0,
      depthWrite: false,
    },
  },

  station: {
    screenW: 2.4,
    screenH: 1.35,
    centerY: 1.75,
    bezel: 0.03,
    depth: 0.045,
    wallGap: 0.03,
    bezelColor: '#1a1c20',
    bezelMetalness: 0.75,
    bezelRoughness: 0.32,
    screenEmissive: 1.55,
    coverGlassOpacity: 0.07,
    coverGlassRoughness: 0.08,
    plaque: { w: 0.42, h: 0.3, y: 1.32, gap: 0.18, tilt: 0.12, depth: 0.018 },
    slats: { w: 3.4, h: 3.5, slat: 0.045, gap: 0.035, depth: 0.04, standoff: 0.015 },
    canvas: { width: 1280, height: 720, fps: 14 },
  },

  cvHeader: {
    w: 5.4, h: 1.95, centerY: 2.15, standoff: 0.09, pinRadius: 0.011, canvasWidth: 2368,
    panel: { pad: 0.3, padBottom: 0.62, depth: 0.04, wallGap: 0.02, color: '#9a7656', halo: { color: '#ffc78a', opacity: 0.5, spread: 0.55 } },
    cta: { w: 1.1, h: 0.22, y: -1.32, canvasWidth: 880 },
  },
  timeline: { backlight: 0.2, w: 1.2, h: 1.64, centerY: 1.62, standoff: 0.03, depth: 0.022, frame: 0.014, spacing: 1.9, canvasWidth: 600 },
  dropShadow: { opacity: 0.38, spread: 0.12, offsetY: -0.05, textureSize: 256 },
  skills: {
    position: [-8, 0, 1.0], w: 2.2, d: 0.95, h: 0.92, topTilt: 0.22, canvasWidth: 1400, capColor: '#cdbd9f',
    displayDepth: 0.44,
    vitrine: {
      z: -0.23, depth: 0.42, height: 0.5, inset: 0.35, frame: 0.03,
      frameColor: '#6a5236', glassOpacity: 0.12,
      artifactRadius: 0.13, latticeColor: '#7fd1b0', coreColor: '#ffd9a8', coreIntensity: 2.4,
      uplightColor: '#ffc98e', spinSpeed: 0.25,
    },
  },
  reception: {
    position: [0, 0, 3.3], w: 2.6, d: 0.85, h: 1.06, canvasWidth: 1800,
    terminal: { offset: [0.72, -0.05], size: [0.46, 0.3], tilt: 0.2, standHeight: 0.07, emissive: 1.25, canvas: [920, 600] },
    props: [
      ['deskLamp', -1.0, -0.12, 0.48, 0.6],
      ['books', -0.45, -0.18, 0.12, 0.2],
      ['woodenBowl', 0.2, -0.2, 0.08, 0],
    ],
  },

  contactShadow: { opacity: 0.42, y: 0.003, textureSize: 128 },

  grounding: {
    toeHeight: 0.08,
    toeInset: 0.07,
    toeColor: '#1f1c19',
    ledColor: '#ffc98e',
    ledIntensity: 2.6,
    capHeight: 0.04,
    capOverhang: 0.015,
    capBevel: 0.008,
    floorGlow: { opacity: 0.42, spread: 0.55, color: '#ffc58a', textureSize: 128 },
  },

  postprocessing: {
    aoRadius: 0.45,
    aoIntensity: 1.5,
    aoDistanceFalloff: 1.0,
    aoDenoiseRadius: 12,
    aoColor: '#000000',
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.26,
    bloomRadius: 0.6,
    bloomLevels: 5,
    contrast: 0.06,
    brightness: 0.0,
    grain: 0.02,
    vignetteOffset: 0.32,
    vignetteDarkness: 0.42,
  },
};
```

### src/config/visitor.config.js
```js
const DEG = Math.PI / 180;

export const VISITOR_CONFIG = {
  eye: { stand: 1.68, crouch: 1.22, seat: 1.12, lambda: 9 },
  crouchSpeedScale: 0.45,

  lens: { fov: 52, sprintFovBoost: 3.5, lambda: 5 },

  bob: {
    stepFrequency: 7.6,
    vertical: 0.024,
    lateral: 0.014,
    strafeRoll: 0.8 * DEG,
    stepRoll: 0.25 * DEG,
    rollLambda: 8,
    landingDip: 0.06,
    landingStiffness: 90,
    landingDamping: 13,
    breathing: { amplitude: 0.0045, period: 4.4 },
  },

  seat: {
    maxDistance: 2.8,
    gazeRadius: 0.75,
    gazeIntervalMs: 120,
    sitSeconds: 0.85,
    standSeconds: 0.7,
    settleDip: 0.035,
    yawLimit: 75 * DEG,
    pitchMin: -25 * DEG,
    pitchMax: 40 * DEG,
    forwardOffset: { sofa: 0.08, armChair: 0.05, loungeChair: 0.1, modularSofa: 0.12 },
    exitDistance: 0.95,
    maxProjectDistance: 9,
    slots: ['sofa', 'armChair', 'loungeChair'],
    zoneContext: { wingB: 'cinema', lounge: 'courtyard' },
    breathing: { amplitude: 0.0035, period: 4.8 },
  },

  cinemaMood: { dim: 0.35, lambda: 2.2, lookLambda: 4 },

  avatar: {
    modelPath: null,
    height: 1.78,
    clips: { idle: 'idle', walk: 'walk', sitDown: 'sit_down', sitIdle: 'sit_idle', standUp: 'stand_up' },
  },

  keys: {
    crouch: ['KeyC'],
    avatar: ['KeyV'],
    standUp: ['Space'],
    cinemaPrev: ['ArrowLeft'],
    cinemaNext: ['ArrowRight'],
    cinemaWatch: ['Enter'],
  },
};
```

### src/portfolio2d/webgl/ArtifactModel.jsx · signatures only
```jsx
'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '../hooks/useMotionPrefs';

const A = PORTFOLIO2D_CONFIG.webgl.artifact;

function grounded(object, height) { … }

export function ArtifactModel({ host }) { … }
```

### src/scene/Player/CameraController.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { emitVisitorEvent } from '@/lib/visitorEvents';
import { consumeTeleport } from '@/lib/teleport';
import { readViewPreset } from '@/lib/viewPreset';
import { usePointerLookInput } from '@/scene/Player/usePointerLookInput';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { GUIDED, handlePhaseChange, updateGuidedCamera } from './guidedCamera';
import { createHeadBob, updateHeadBob } from './headBob';
import { createSeatRig, updateSeatCamera } from './seatCamera';
import { updateLens } from './lens';

const { damp } = THREE.MathUtils;
const onStep = (intensity) => emitVisitorEvent('footstep', { intensity });

export function CameraController({ bodyRef }) { … }
```

### src/scene/Player/usePointerLookInput.js · signatures only
```js
'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { sitOnGazedSeat } from '@/hooks/visitorKeys';
import { useGameStore } from '@/store/useGameStore';

export function usePointerLookInput(targetYawRef, targetPitchRef) { … }
```

### src/scene/exhibits/useCanvasTexture.js · signatures only
```js
'use client';

import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function useCanvasTexture(draw, width, height, data) { … }
```

### src/scene/exhibits/useFocusRegistration.js · signatures only
```js
'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { registerExhibitMesh, unregisterExhibitMesh } from '@/hooks/useFocusRaycast';

export function useFocusRegistration(id) { … }
```

### src/scene/exhibits/useScreenTexture.js · signatures only
```js
'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  ensureScreen,
  getScreenTexture,
  releaseScreen,
  retainScreen,
  subscribeScreen,
} from '@/scene/exhibits/videoExhibitManager';

export function useScreenTexture(exhibit) { … }
```

### src/scene/interactions/seatContext.js · signatures only
```js
import { useVisitorStore } from '@/store/useVisitorStore';
import { getSeat } from './seatRegistry';

export function seatContextNow() { … }
```

### src/scene/materials/usePBRTextureSet.js · signatures only
```js
'use client';

import { useEffect, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';

export function usePBRTextureSet(slot, repeatX = 1, repeatY = 1) { … }

export function preloadPBRTextures() { … }
```

### src/store/useGameStore.js · signatures only
```js
import { create } from 'zustand';
import { QUALITY_CONFIG, QUALITY_PRESETS, QUALITY_TIERS } from '@/config/quality.config';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';
import { requestExhibitTeleport } from '@/lib/teleport';

function readStoredQuality() { … }

export const useGameStore = create((set, get) => ( … ));
```

### src/store/useLightingStore.js · signatures only
```js
import { create } from 'zustand';

const STORAGE_KEY = 'gallery-lighting-mode';

function readPreference() { … }

export const useLightingStore = create((set, get) => ( … ));

export const selectBakedActive = (s) => s.bakeStatus === 'ready' && s.preferBaked;
```

### src/store/useMoodStore.js · signatures only
```js
'use client';

import { create } from 'zustand';
import { MOOD_CONFIG } from '@/config/mood.config';

const readStored = () => { … };

export const useMoodStore = create((set, get) => ( … ));
```

### src/store/usePhotoStore.js · signatures only
```js
'use client';

import { create } from 'zustand';

export const usePhotoStore = create((set, get) => ( … ));
```

### src/store/useVisitorStore.js · signatures only
```js
import { create } from 'zustand';

export const useVisitorStore = create((set, get) => ( … ));

export function visitorState(phase, seatStage, seatContext) { … }
```

### src/ui/Inspect/useFileExists.js · signatures only
```js
'use client';

import { useEffect, useState } from 'react';

const cache = new Map();

export function useFileExists(url) { … }
```

### src/ui/Inspect/useVideoAvailability.js · signatures only
```js
'use client';

import { useEffect, useState } from 'react';
import { probeVideo } from '@/scene/exhibits/videoExhibitManager';

export function useVideoAvailability(url) { … }
```

### src/utils/normalizeAndGroundModel.js · signatures only
```js
import * as THREE from 'three';

const box = new THREE.Box3();
const size = new THREE.Vector3();
const center = new THREE.Vector3();

export function normalizeAndGroundModel(
  model,
  targetHeightMeters,
  surfaceY = 0,
  { envMapIntensity = 1, anisotropy = 8, castShadow = true, receiveShadow = true } = {}
) { … }
```
## Not included
- omitted (budget): 322 files — see `[omitted]` in Structure
- too large: public/draco/draco_decoder.js (500 KB)
