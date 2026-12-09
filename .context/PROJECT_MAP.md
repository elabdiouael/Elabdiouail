# Project: Elabdiouail
_llm_extractor v3.0 · 2026-12-09 14:56 · 69 files · ~13,643 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget).

## Overview
**Stack:** Next.js 16, React 19, Three.js, R3F, Zustand
**Files:** jsx 65, js 56, css 16, md 6, json 3, yaml 1
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`next build` | start=`next start` | lint=`eslint` | fetch-assets=`node scripts/fetch-museum-assets.mjs` · deps: @react-three/drei@10.7.9, @react-three/fiber@9.8.2, @react-three/postprocessing@3.2.2, @react-three/rapier@2.2.0, n8ao@2.1.1, next@16.5.1, postprocessing@6.39.6, react@19.3.1, react-dom@19.3.1, three@0.187.0, zustand@5.1.0 · devDeps: eslint, eslint-config-next

### Front routes
- pages: `/`

## Structure
```
Elabdiouail/
  .github/workflows/
    ai-context-map.yml
  public/
    assets/
      videos/
        README.md
      asset-manifest.json [omitted]
    cv/
      README.md
    draco/ (1 files omitted)
  scripts/ (1 files omitted)
  src/
    app/
      layout.jsx
      page.jsx [sig]
      globals.css [omitted]
      page.module.css [omitted]
    config/
      assets.config.js
      atmosphere.config.js
      furniture.config.js
      interaction.config.js
      lighting.config.js
      museum.config.js
      player.config.js
      quality.config.js
      scene.config.js
    data/ (4 files omitted)
    hooks/
      useDeviceCapabilities.js [sig]
      useFocusRaycast.js [sig]
      useKeyboardControls.js [sig]
      useQualityPreset.js [sig]
      useReducedMotion.js [sig]
    lib/
      ambientSoundscape.js [sig]
      exhibitPrompt.js
      getExhibitViewpoint.js [sig]
      pointerLock.js [sig]
      viewPreset.js [sig]
      walkableArea.js [sig]
    scene/
      Player/
        CameraController.jsx [sig]
        usePointerLookInput.js [sig]
        Player.jsx [omitted]
      architecture/ (10 files omitted)
      assets/
        ArchvizModel.jsx [sig]
        useArchvizModel.js [sig]
      atmosphere/
        SwayingModel.jsx [sig]
        … +7 files omitted
      core/ (4 files omitted)
      exhibits/
        useCanvasTexture.js [sig]
        useFocusRegistration.js [sig]
        useScreenTexture.js [sig]
        … +13 files omitted
      furniture/ (5 files omitted)
      lighting/ (6 files omitted)
      materials/
        PBRMaterial.jsx [sig]
        SurfaceMaterial.jsx [sig]
        sharedMaterials.js [sig]
        stoneJointsChunk.js [sig]
        usePBRTextureSet.js [sig]
      postprocessing/
        PostProcessing.jsx [sig]
      AtmosphereLayer.jsx [omitted]
      Environment.jsx [omitted]
      Experience.jsx [omitted]
      MuseumScene.jsx [omitted]
    store/
      useGameStore.js [sig]
    ui/
      Fallback/
        CareerSection.jsx [sig]
        ProjectsList.jsx [sig]
        SceneErrorBoundary.jsx [sig]
        ProjectsList.module.css [omitted]
      HUD/
        ControlsBar.jsx [sig]
        Crosshair.jsx [sig]
        HUD.jsx [sig]
        PauseMenu.jsx [sig]
        PerfCounter.jsx [sig]
        ProjectOverlay.jsx [sig]
        QualityToggle.jsx [sig]
        SoundToggle.jsx [sig]
        TourNavigator.jsx [sig]
        … +8 files omitted
      Inspect/
        CvDownload.jsx [sig]
        CvModal.jsx [sig]
        InspectLayer.jsx [sig]
        ModalShell.jsx [sig]
        TheaterModal.jsx [sig]
        VideoPlayer.jsx [sig]
        useFileExists.js [sig]
        useVideoAvailability.js [sig]
        Modal.module.css [omitted]
        TheaterModal.module.css [omitted]
        VideoPlayer.module.css [omitted]
      Loading/
        LoadingProgress.jsx [sig]
        LoadingProgress.module.css [omitted]
      StartScreen/
        StartScreen.jsx [sig]
        StartScreen.module.css [omitted]
    utils/
      boxProjectUVs.js [sig]
      disposeObject3D.js [sig]
      fitDirectionalShadow.js [sig]
      normalizeAndGroundModel.js [sig]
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

## Floorplan (real meters, 1.65 m eye height)

| Zone | Contents |
|---|---|
| Atrium (7.2 m high) | Recessed skylight with sunbeams and dust motes, reception plinth with name + "Start Guided Tour (T)", sculpture plinths |
| Wing A — About & Career | Typographic CV header on pin standoffs, 6 backlit timeline plaques, illuminated skills pedestal, armchairs |
| Wing B — Project Cinema | 6 stations: 2.4 × 1.35 m screens on concrete or oak-slat walls, track spotlight, angled plaque, leather benches |
| Lounge | Oak slat soffit, scanned sofa/chairs/plants, glazing onto a sunlit courtyard with swaying olive trees |

## Controls

`WASD` move · `Shift` sprint · mouse look · `E` / click inspect · `T` guided tour (`←/→`) · `F` FPS & draw calls · `M` ambient sound · `Esc` menu (Ultra / High / Performance presets).

## Rendering & performance design

- **One shadow caster:** the sun (2048² PCF, tight frustum), rendered for 3 frames after load or a preset change, then frozen (`shadowMap.autoUpdate = false`).
- **Track spotlights, portal RectAreaLights and IBL** cast no shadows; grounding comes from half-res N8AO plus baked contact-shadow decals.
- **No transmission:** glass is a transparent clearcoat material, so the scene is never rendered twice.
- **Instancing & merging:** walls/ceilings are 4 merged meshes; slats, mullions, track fixtures and contact shadows are one `InstancedMesh` each. about 125 draw calls measured during the tour.
- **Video proximity culling:** at most 2 screens (1 on Performance) decode at once — only those within 11 m and in front of the camera; others pause. Missing MP4s show an animated canvas preview.
- **Post:** N8AO → Bloom (threshold 1.15) → SMAA → AgX tone mapping (applied once) → contrast curve → film grain → vignette.
- **Presets:** pixel ratio 1.5 / 1.2 / 1.0, AO and bloom off on Performance.

## Code map

`src/scene/{architecture,materials,lighting,exhibits,furniture,atmosphere,postprocessing,assets,core,Player}`, data in `src/data`, UI in `src/ui`, every tunable in `src/config`. Real CC0 assets from Poly Haven live in `public/assets` (`npm run fetch-assets` re-downloads them via `scripts/fetch-museum-assets.mjs`).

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

### .github/workflows/ai-context-map.yml
```yaml
name: Update AI Context Map

on:
  push:
    paths-ignore:
      - '.context/PROJECT_MAP.md'

permissions:
  contents: write

jobs:
  update-map:
    runs-on: ubuntu-latest
    if: "!contains(github.event.head_commit.message, '[skip ci]')"
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - name: Regenerate .context/PROJECT_MAP.md
        run: |
          if [ ! -f "scripts/llm_extractor.py" ]; then exit 0; fi
          mkdir -p .context
          python - "skeleton" "15000" "scripts/llm_extractor.py" << 'PYEOF'
          import re, subprocess, sys
          from pathlib import Path

          mode, max_tokens, excl = sys.argv[1], sys.argv[2], sys.argv[3]
          out = Path(".context/PROJECT_MAP.md")
          tmp = Path(".context/PROJECT_MAP.tmp.md")
          cmd = [sys.executable, "scripts/llm_extractor.py", ".", "-m", mode, "-t", max_tokens, "-o", str(tmp)]
          if excl:
              cmd += ["--exclude", excl]
          try:
              res = subprocess.run(cmd)
              if res.returncode == 0 and tmp.is_file():
                  strip_ts = lambda s: re.sub(r"^_llm_extractor .*_$", "", s, count=1, flags=re.M)
                  new_txt = tmp.read_text(encoding="utf-8", errors="ignore")
                  old_txt = out.read_text(encoding="utf-8", errors="ignore") if out.is_file() else ""
                  if strip_ts(new_txt) != strip_ts(old_txt):
                      out.write_text(new_txt, encoding="utf-8", newline="\n")
          finally:
              tmp.unlink(missing_ok=True)
          PYEOF
      - name: Commit updated map
        run: |
          if [ -n "$(git status --porcelain .context/PROJECT_MAP.md)" ]; then
            git config user.name "github-actions[bot]"
            git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
            git add .context/PROJECT_MAP.md
            git commit -m "chore(ai): update PROJECT_MAP.md [skip ci]"
            git push
          fi
```

### public/assets/videos/README.md
```md
Drop project demo videos here: project-1.mp4 … project-6.mp4 (H.264 MP4, 720p/1080p, < 8 MB).
See PORTFOLIO_SETUP.md at the repository root.
```

### public/cv/README.md
```md
Drop your CV here as cv.pdf. See PORTFOLIO_SETUP.md at the repository root.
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
import { useGameStore } from '@/store/useGameStore';
import styles from './page.module.css';

const Experience = dynamic(() => import('@/scene/Experience'), {
  ssr: false,
});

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
    grass: pbrSet('leafy_grass', '1k', [0.311, 0.229, 0.101]),
  },

  models: {
    loungeChair: { path: `${MODELS}/mid_century_lounge_chair.glb` },
    armChair: { path: `${MODELS}/modern_arm_chair_01.glb` },
    sofa: { path: `${MODELS}/sofa_03.glb` },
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
    shrubA: { path: `${MODELS}/shrub_02.glb`, nodes: ['shrub_02_b'] },
    shrubB: { path: `${MODELS}/shrub_02.glb`, nodes: ['shrub_02_c'] },
  },

  modelEnvMapIntensity: 1.0,
};
```

### src/config/atmosphere.config.js
```js
export const ATMOSPHERE = {
  sky: {
    radius: 220,
    zenith: '#4f86c9',
    horizon: '#d7e6f3',
    ground: '#c9c1b2',
    sunColor: '#fff1d6',
    sunGlow: 0.35,
  },

  wind: {
    strength: 0.06,
    speed: 1.1,
    rampHeight: 2.6,
  },

  olive: {
    trunkColor: '#5b4b3d',
    trunkHeight: 1.7,
    canopy: [
      { slot: 'shrubA', height: 2.4, offset: [0, 1.35, 0], rotY: 0 },
      { slot: 'shrubB', height: 2.0, offset: [0.7, 1.75, 0.3], rotY: 1.9 },
      { slot: 'shrubA', height: 1.9, offset: [-0.6, 1.7, -0.35], rotY: 3.7 },
      { slot: 'shrubB', height: 1.7, offset: [0.1, 2.3, 0.5], rotY: 5.1 },
    ],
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

### src/config/furniture.config.js
```js
const PI = Math.PI;

export const FURNITURE = {
  bench: { length: 1.9, depth: 0.5, seatHeight: 0.44, cushion: 0.09, legInset: 0.16, legSize: 0.04 },
  benches: [
    { key: 'b1', pos: [12, 0, 7.4], rotY: PI / 2 },
    { key: 'b2', pos: [12, 0, -1.6], rotY: PI / 2 },
    { key: 'b3', pos: [12, 0, -7.4], rotY: 0 },
    { key: 'a1', pos: [-13.2, 0, -6.2], rotY: 0 },
  ],

  models: [
    { key: 'sofa', slot: 'sofa', height: 0.82, pos: [0, 0, -4.6], rotY: PI, shadow: [2.9, 1.1] },
    { key: 'table', slot: 'coffeeTable', height: 0.4, pos: [0, 0, -6.3], rotY: PI / 2, shadow: [1.4, 0.8] },
    { key: 'chairL', slot: 'loungeChair', height: 0.95, pos: [-2.1, 0, -7.9], rotY: 0.35, shadow: [1.0, 1.1] },
    { key: 'chairR', slot: 'loungeChair', height: 0.95, pos: [2.1, 0, -7.9], rotY: -0.35, shadow: [1.0, 1.1] },
    { key: 'books', slot: 'books', height: 0.2, pos: [-0.2, 0.4, -6.4], rotY: 0.3 },
    { key: 'vaseTable', slot: 'vaseB', height: 0.3, pos: [0.25, 0.4, -6.0], rotY: 0 },
    { key: 'armA1', slot: 'armChair', height: 0.92, pos: [-16.6, 0, 10.4], rotY: PI * 0.75, shadow: [0.95, 0.95] },
    { key: 'armA2', slot: 'armChair', height: 0.92, pos: [-14.6, 0, 10.6], rotY: PI * 1.1, shadow: [0.95, 0.95] },
    { key: 'lampA', slot: 'deskLamp', height: 0.55, pos: [-15.6, 0.62, 11.3], rotY: PI },
    { key: 'plantAtriumW', slot: 'plantTall', height: 2.1, pos: [-5.1, 0, 11.1], rotY: 0.4, shadow: [0.8, 0.8] },
    { key: 'plantAtriumE', slot: 'plantBushy', height: 2.3, pos: [5.1, 0, 11.1], rotY: 1.1, shadow: [0.8, 0.8] },
    { key: 'plantLoungeW', slot: 'plantBushy', height: 2.4, pos: [-5.2, 0, -11.1], rotY: 2.2, shadow: [0.8, 0.8] },
    { key: 'plantLoungeE', slot: 'plantTall', height: 2.2, pos: [5.2, 0, -11.1], rotY: 0.9, shadow: [0.8, 0.8] },
    { key: 'plantWingB', slot: 'plantTall', height: 2.0, pos: [17.1, 0, 11.1], rotY: 2.6, shadow: [0.8, 0.8] },
    { key: 'plantWingA', slot: 'plantBushy', height: 2.2, pos: [-17.1, 0, -11.1], rotY: 0.2, shadow: [0.8, 0.8] },
    { key: 'calathea', slot: 'plantCalathea', height: 0.62, pos: [2.3, 0, 4.0], rotY: 0.6, shadow: [0.9, 0.7] },
  ],

  plinths: [
    { key: 'bust', pos: [-4.1, 0, 1.4], size: [0.46, 1.05, 0.46], object: { slot: 'bust', height: 0.52, rotY: 0.5 } },
    { key: 'vase', pos: [4.1, 0, 1.4], size: [0.42, 0.9, 0.42], object: { slot: 'vaseA', height: 0.48, rotY: 0 } },
    { key: 'lampPlinth', pos: [-15.6, 0, 11.3], size: [0.5, 0.62, 0.5], object: null },
  ],
  plinthColor: '#f1efea',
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
    viewDistance: { project: 3.8, timeline: 2.6, cvHeader: 6.2, skills: 2.9, about: 3.4 },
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
  },
};
```

### src/config/lighting.config.js
```js
const SUN_DIRECTION = [-0.42, 1, 0.5];

export const LIGHTING_CONFIG = {
  renderer: {
    exposure: 1.05,
  },

  environment: {
    intensity: 0.58,
    rotationY: 2.4,
  },

  fill: {
    hemisphereIntensity: 0.32,
    hemisphereSky: '#e4ecf7',
    hemisphereGround: '#cbb89c',
  },

  sun: {
    color: '#ffe3c2',
    intensity: 3.6,
    direction: SUN_DIRECTION,
    distance: 45,
    target: [0, 0, 0],
    shadowBounds: { min: [-18.4, -0.1, -12.6], max: [18.4, 8.2, 12.6] },
    shadowMargin: 0.4,
    shadowBias: -0.00035,
    shadowNormalBias: 0.03,
  },

  portals: {
    color: '#eef3ff',
    panels: [
      { key: 'skylight', pos: [0, 7.15, 6], normal: [0, -1, 0], size: [6, 6], intensity: 3.2, tier: 'performance' },
      { key: 'glazing', pos: [0, 2.4, -11.8], normal: [0, 0, 1], size: [12, 4.6], intensity: 2.4, tier: 'high' },
      { key: 'entrance', pos: [0, 1.7, 11.8], normal: [0, 0, -1], size: [4.4, 3.4], intensity: 1.6, tier: 'ultra' },
    ],
  },

  track: {
    color: '#ffd6aa',
    intensity: 30,
    angle: 0.34,
    penumbra: 0.75,
    distance: 10,
    decay: 2,
    standoff: 1.9,
    dropFromCeiling: 0.45,
    fixtureRadius: 0.055,
    fixtureLength: 0.2,
    railWidth: 0.035,
    railHeight: 0.035,
    fixtureColor: '#16171a',
    lensColor: '#ffe2bd',
    lensEmissive: 2.6,
  },

  sunbeams: {
    color: '#fff0cf',
    opacity: 0.045,
    fresnelPower: 1.6,
    direction: SUN_DIRECTION,
    beams: [
      { top: [-1.4, 7.3, 4.4], length: 8.2, radiusTop: 1.1, radiusBottom: 1.6 },
      { top: [1.2, 7.3, 7.6], length: 8.4, radiusTop: 1.0, radiusBottom: 1.5 },
    ],
  },

  dust: {
    color: '#ffe8c0',
    size: 0.02,
    opacity: 0.55,
    driftSpeed: 0.06,
    driftAmplitude: 0.35,
    volumes: [{ center: [2.0, 3.4, 3.2], size: [6.0, 5.2, 6.0] }],
  },
};
```

### src/config/museum.config.js
```js
const T = 0.3;
const WING_H = 4.8;
const ATRIUM_H = 7.2;
const DOOR_H = 3.6;

export const MUSEUM = {
  wallThickness: T,
  wingHeight: WING_H,
  atriumHeight: ATRIUM_H,
  reveal: { height: 0.06, depth: 0.018 },
  ceilingThickness: 0.3,

  bounds: { minX: -18, maxX: 18, minZ: -12, maxZ: 12 },

  zones: {
    atrium: { x: [-6, 6], z: [0, 12], h: ATRIUM_H },
    lounge: { x: [-6, 6], z: [-12, 0], h: WING_H },
    wingA: { x: [-18, -6], z: [-12, 12], h: WING_H },
    wingB: { x: [6, 18], z: [-12, 12], h: WING_H },
  },

  walls: [
    { id: 'west', axis: 'z', at: -18, from: -12, to: 12, h: WING_H, finish: 'plaster' },
    { id: 'east', axis: 'z', at: 18, from: -12, to: 12, h: WING_H, finish: 'concrete' },
    { id: 'northA', axis: 'x', at: -12, from: -18, to: -6, h: WING_H, finish: 'plaster' },
    { id: 'northB', axis: 'x', at: -12, from: 6, to: 18, h: WING_H, finish: 'concrete' },
    { id: 'southA', axis: 'x', at: 12, from: -18, to: -6, h: WING_H, finish: 'plaster' },
    { id: 'southB', axis: 'x', at: 12, from: 6, to: 18, h: WING_H, finish: 'plaster' },
    {
      id: 'southAtrium', axis: 'x', at: 12, from: -6, to: 6, h: ATRIUM_H, finish: 'concrete',
      openings: [{ from: -2.2, to: 2.2, top: 3.4, glazed: true }],
    },
    {
      id: 'atriumWest', axis: 'z', at: -6, from: 0, to: 12, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [{ from: 4, to: 8, top: DOOR_H }],
    },
    {
      id: 'atriumEast', axis: 'z', at: 6, from: 0, to: 12, h: ATRIUM_H, finish: { pos: 'plaster', neg: 'concrete' },
      openings: [{ from: 4, to: 8, top: DOOR_H }],
    },
    {
      id: 'loungeWest', axis: 'z', at: -6, from: -12, to: 0, h: WING_H, finish: 'plaster',
      openings: [{ from: -8, to: -4, top: DOOR_H }],
    },
    {
      id: 'loungeEast', axis: 'z', at: 6, from: -12, to: 0, h: WING_H, finish: 'plaster',
      openings: [{ from: -8, to: -4, top: DOOR_H }],
    },
    {
      id: 'atriumNorth', axis: 'x', at: 0, from: -6, to: 6, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [{ from: -3, to: 3, top: 3.9 }],
    },
  ],

  glazing: { z: -12, from: -6, to: 6, h: WING_H, mullionSpacing: 2, mullion: 0.07, frameDepth: 0.14 },

  entranceGlazing: { z: 12, from: -2.2, to: 2.2, h: 3.4, mullionSpacing: 2.2, mullion: 0.06, frameDepth: 0.12 },

  forecourt: { x: [-16, 16], z: [12.15, 32], groundY: -0.08 },

  skylight: { x: [-3, 3], z: [3, 9], wellDepth: 0.9 },

  loungeSoffit: { x: [-5.4, 5.4], z: [-11.4, -0.6], drop: 0.35, slat: 0.05, gap: 0.07, depth: 0.12 },

  courtyard: {
    x: [-16, 16],
    z: [-26, -12.15],
    groundY: -0.08,
    wallZ: -26,
    wallHeight: 3.6,
    oliveTrees: [
      { pos: [-7.5, -18.5], scale: 1.15 },
      { pos: [0.8, -21.5], scale: 1.3 },
      { pos: [8.2, -17.8], scale: 1.05 },
    ],
    shrubSpacing: 3.2,
    shrubHeights: [1.4, 2.0],
  },
};
```

### src/config/player.config.js
```js
export const PLAYER_CONFIG = {
  spawnPosition: [0, 0.88, 10.6],
  initialYaw: 0,
  initialPitch: -0.03,

  viewPresets: {
    entrance: { pos: [0, 0.86, 10.6], yaw: 0, pitch: -0.03 },
    cv: { pos: [-9.2, 0.86, 3.5], yaw: 1.05, pitch: 0.0 },
    cinema: { pos: [9.4, 0.86, 3.8], yaw: -0.9, pitch: -0.02 },
    lounge: { pos: [1.5, 0.86, -1.8], yaw: 0.08, pitch: 0.0 },
  },

  walkSpeed: 3.6,
  sprintSpeed: 6.4,
  movementAccelLambda: 11.5,
  movementDecelLambda: 14.0,
  jumpVelocity: 4.4,
  groundedThreshold: 0.14,

  capsuleHalfHeight: 0.52,
  capsuleRadius: 0.32,
  eyeHeightOffset: 0.79,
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
    aoSamples: 12,
    aoDenoiseSamples: 6,
    bloom: true,
    grain: true,
    portalTier: 'ultra',
    dustCount: 120,
    maxPlayingVideos: 2,
  },
  high: {
    label: 'High',
    maxDpr: 1.2,
    shadowMapSize: 2048,
    shadowRadius: 2,
    ao: true,
    aoHalfRes: true,
    aoSamples: 8,
    aoDenoiseSamples: 4,
    bloom: true,
    grain: true,
    portalTier: 'high',
    dustCount: 120,
    maxPlayingVideos: 2,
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
  },
};

export const QUALITY_TIERS = ['performance', 'high', 'ultra'];

export const QUALITY_CONFIG = {
  defaultPreset: 'high',
  storageKey: 'museum-quality-preset',
  degradedDpr: 1,
  shadowBakeFrames: 3,
};

export function tierIncluded(presetTier, featureTier) {
  return QUALITY_TIERS.indexOf(presetTier) >= QUALITY_TIERS.indexOf(featureTier);
}
```

### src/config/scene.config.js
```js
export const SCENE_CONFIG = {
  cameraFov: 50,
  cameraNear: 0.08,
  cameraFar: 260,

  fog: { color: '#e8edf2', density: 0.0055 },

  colors: {
    plaster: '#efece6',
    concrete: '#b9b2a6',
    floorStone: '#d9cdb8',
    oak: '#b88a5c',
    leather: '#3b2b21',
    steel: '#17181b',
    reveal: '#26241f',
    ceiling: '#f3f1ec',
    accentBlue: '#1E3A8A',
    accentEmerald: '#047857',
    courtyardWall: '#cdbb9f',
    courtyardPaving: '#cfc4b2',
    trunk: '#5b4b3d',
    grassTint: '#8d8a66',
  },

  materials: {
    floor: { tile: 3.6, roughness: 0.5, normalScale: 0.3, envMapIntensity: 0.8, joint: [1.2, 0.6], jointWidth: 0.004, jointDarken: 0.6, tileVariation: 0.05 },
    plaster: { tile: 2.6, roughness: 0.96, normalScale: 0.15 },
    ceiling: { envMapIntensity: 0.18, normalScale: 0.08, bounce: '#f4efe6', bounceIntensity: 0.16 },
    concrete: { tile: 3.2, roughness: 0.9, normalScale: 0.55 },
    oak: { tile: 1.4, roughness: 0.58, normalScale: 0.5 },
    leather: { tile: 0.9, roughness: 0.62, normalScale: 0.7 },
    steel: { metalness: 0.85, roughness: 0.34 },
    glass: {
      color: '#eef5fb',
      transparent: true,
      opacity: 0.12,
      roughness: 0.04,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.7,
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
    slats: { w: 3.5, h: 3.9, slat: 0.045, gap: 0.035, depth: 0.04, standoff: 0.015 },
    canvas: { width: 1280, height: 720, fps: 14 },
  },

  cvHeader: { w: 7.4, h: 2.7, centerY: 2.6, standoff: 0.045, pinRadius: 0.012, canvasWidth: 2368 },
  timeline: { w: 1.5, h: 2.05, centerY: 1.75, standoff: 0.06, depth: 0.05, glow: 1.4, canvasWidth: 600 },
  skills: { position: [-12, 0, 1.6], w: 2.4, d: 1.05, h: 0.92, topTilt: 0.22, canvasWidth: 1400 },
  reception: { position: [0, 0, 4.6], w: 3.0, d: 0.95, h: 1.08, glowHeight: 0.04, canvasWidth: 1800 },

  contactShadow: { opacity: 0.42, y: 0.003, textureSize: 128 },

  postprocessing: {
    aoRadius: 0.55,
    aoIntensity: 2.0,
    aoDistanceFalloff: 1.0,
    aoDenoiseRadius: 12,
    aoColor: '#000000',
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.16,
    bloomRadius: 0.6,
    contrast: 0.06,
    brightness: 0.0,
    grain: 0.025,
    vignetteOffset: 0.32,
    vignetteDarkness: 0.42,
  },
};
```

### src/hooks/useDeviceCapabilities.js · signatures only
```js
'use client';

import { useEffect, useState } from 'react';

function detectWebGLSupport() { … }

function detectTouchDevice() { … }

export function useDeviceCapabilities() { … }
```

### src/hooks/useFocusRaycast.js · signatures only
```js
'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { useGameStore } from '@/store/useGameStore';

const exhibitMeshRegistry = new Map();
const CENTER_NDC = new THREE.Vector2(0, 0);

export function registerExhibitMesh(id, mesh) { … }

export function unregisterExhibitMesh(id, mesh) { … }

export function useFocusRaycast() { … }
```

### src/hooks/useKeyboardControls.js · signatures only
```js
'use client';

import { useEffect, useRef } from 'react';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { useGameStore } from '@/store/useGameStore';

const INITIAL_INPUT = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  jump: false,
};

function matchesKey(code, list) { … }

export function useKeyboardControls() { … }
```

### src/hooks/useQualityPreset.js · signatures only
```js
import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';

export function useQualityPreset() { … }
```

### src/hooks/useReducedMotion.js · signatures only
```js
'use client';

import { useEffect, useRef } from 'react';

export function useReducedMotionRef() { … }
```

### src/lib/ambientSoundscape.js · signatures only
```js
import { ATMOSPHERE } from '@/config/atmosphere.config';

let ctx = null;
let master = null;

function brownNoiseBuffer(context) { … }

function build() { … }

export function setAmbientSound(on) { … }
```

### src/lib/exhibitPrompt.js
```js
const VERBS = {
  project: 'Inspect Project',
  timeline: 'Read Milestone',
  cvHeader: 'Open CV',
  skills: 'View Skills',
  about: 'Meet the Engineer',
};

export const exhibitPrompt = (exhibit) => (exhibit ? VERBS[exhibit.kind] || 'Inspect' : '');
```

### src/lib/getExhibitViewpoint.js · signatures only
```js
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { facingNormal } from '@/data/placements';

export function getExhibitViewpoint(exhibit) { … }
```

### src/lib/pointerLock.js · signatures only
```js
export function requestGalleryPointerLock() { … }

export function releaseGalleryPointerLock() { … }
```

### src/lib/viewPreset.js · signatures only
```js
import { PLAYER_CONFIG } from '@/config/player.config';

export function readViewPreset() { … }
```

### src/lib/walkableArea.js · signatures only
```js
import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';
import { PLAYER_CONFIG } from '@/config/player.config';

const ZONES = Object.values(MUSEUM.zones);

export function clampWalkableXZ(x, z) { … }
```

### src/scene/Player/CameraController.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { getExhibitById, TOUR_STOPS } from '@/data/exhibitRegistry';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';
import { readViewPreset } from '@/lib/viewPreset';
import { clampWalkableXZ } from '@/lib/walkableArea';
import { usePointerLookInput } from '@/scene/Player/usePointerLookInput';
import { useGameStore } from '@/store/useGameStore';

const { damp } = THREE.MathUtils;
const GUIDED = new Set(['tour', 'inspect']);

function guidedExhibit({ phase, tourIndex, inspectId }) { … }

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
import { useGameStore } from '@/store/useGameStore';

export function usePointerLookInput(targetYawRef, targetPitchRef) { … }
```

### src/scene/assets/ArchvizModel.jsx · signatures only
```jsx
'use client';

import { useArchvizModel } from '@/scene/assets/useArchvizModel';

export function ArchvizModel({ slot, height, position = [0, 0, 0], rotation = [0, 0, 0], envMapIntensity }) { … }
```

### src/scene/assets/useArchvizModel.js · signatures only
```js
'use client';

import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { disposeObject3D } from '@/utils/disposeObject3D';
import { normalizeAndGroundModel } from '@/utils/normalizeAndGroundModel';

const refCounts = new Map();
const DISPOSE_GRACE_MS = 1500;

function retain(path) { … }

function release(path, scene) { … }

export function useArchvizModel(slot, { height, surfaceY = 0, envMapIntensity } = {}) { … }

export function preloadArchvizModels() { … }
```

### src/scene/atmosphere/SwayingModel.jsx · signatures only
```jsx
'use client';

import { useLayoutEffect, useRef } from 'react';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { applyWindSway } from '@/scene/atmosphere/windSway';

export function SwayingModel({ baseY = 0, ...props }) { … }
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

import { useEffect, useRef } from 'react';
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

### src/scene/materials/PBRMaterial.jsx · signatures only
```jsx
'use client';

import { useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { injectStoneJoints } from '@/scene/materials/stoneJointsChunk';
import { usePBRTextureSet } from '@/scene/materials/usePBRTextureSet';

export function PBRMaterial({
  slot,
  tile,
  repeat,
  physical = false,
  useAlbedo = true,
  normalScale = 1,
  aoMapIntensity = 0.85,
  roughness = 1,
  metalness = 0,
  joints = null,
  materialRef,
  ...rest
}) { … }
```

### src/scene/materials/SurfaceMaterial.jsx · signatures only
```jsx
'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

export function SurfaceMaterial({ finish, color, ...rest }) { … }
```

### src/scene/materials/sharedMaterials.js · signatures only
```js
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

const cache = new Map();

function shared(key, create) { … }

export const getGlassMaterial = () =>
  shared('glass', () => new THREE.MeshPhysicalMaterial({ ...SCENE_CONFIG.materials.glass }));

export const getSteelMaterial = () =>
  shared('steel', () => { … });
```

### src/scene/materials/stoneJointsChunk.js · signatures only
```js
export function injectStoneJoints(shader, joints) { … }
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

### src/scene/postprocessing/PostProcessing.jsx · signatures only
```jsx
'use client';

import {
  Bloom,
  BrightnessContrast,
  EffectComposer,
  N8AO,
  Noise,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';

export function PostProcessing() { … }
```

### src/store/useGameStore.js · signatures only
```js
import { create } from 'zustand';
import { QUALITY_CONFIG, QUALITY_PRESETS } from '@/config/quality.config';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';

function readStoredQuality() { … }

export const useGameStore = create((set, get) => ( … ));
```

### src/ui/Fallback/CareerSection.jsx · signatures only
```jsx
'use client';

import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SKILL_PILLARS, TIMELINE } from '@/data/cv';
import styles from './ProjectsList.module.css';

export function CareerSection({ tabIndex }) {
  return (
    <section aria-labelledby="classic-career-heading">
      <h2 id="classic-career-heading" className={styles.sectionHeading}>Career &amp; Education</h2>
      <ol className={`${styles.grid} ${styles.plainList}`}>
        {TIMELINE.map((t) => ( … )}
      </ol>

      <h2 className={styles.sectionHeading}>Skills</h2>
      <div className={styles.grid}>
        {SKILL_PILLARS.map((p) => ( … )}
      </div>
      <p className={styles.heroBio}>
        <a className={styles.contactLink} href={INTERACTION_CONFIG.cv.pdfUrl} download tabIndex={tabIndex}>Download full CV (PDF)</a>
      </p>
    </section>
  );
}
```

### src/ui/Fallback/ProjectsList.jsx · signatures only
```jsx
'use client';

import { PROFILE } from '@/data/cv';
import { PROJECTS } from '@/data/exhibitRegistry';
import { CareerSection } from '@/ui/Fallback/CareerSection';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectsList.module.css';

export function ProjectsList({ isVisible, hasWebGL }) { … }
```

### src/ui/Fallback/SceneErrorBoundary.jsx · signatures only
```jsx
'use client';

import { Component } from 'react';
import { useGameStore } from '@/store/useGameStore';

export class SceneErrorBoundary extends Component {
  constructor(props) { … }

  static getDerivedStateFromError() { … }

  componentDidCatch(error) { … }

  render() { … }
}
```

### src/ui/HUD/ControlsBar.jsx · signatures only
```jsx
'use client';

import { useGameStore } from '@/store/useGameStore';
import styles from './ControlsBar.module.css';

export function ControlsBar({ isTouch }) { … }
```

### src/ui/HUD/Crosshair.jsx · signatures only
```jsx
'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { useGameStore } from '@/store/useGameStore';
import styles from './Crosshair.module.css';

export function Crosshair() { … }
```

### src/ui/HUD/HUD.jsx · signatures only
```jsx
'use client';

import { ControlsBar } from '@/ui/HUD/ControlsBar';
import { Crosshair } from '@/ui/HUD/Crosshair';
import { PauseMenu } from '@/ui/HUD/PauseMenu';
import { PerfCounter } from '@/ui/HUD/PerfCounter';
import { ProjectOverlay } from '@/ui/HUD/ProjectOverlay';
import { SoundToggle } from '@/ui/HUD/SoundToggle';
import { TourNavigator } from '@/ui/HUD/TourNavigator';
import { InspectLayer } from '@/ui/Inspect/InspectLayer';

export function HUD({ isTouch }) { … }
```

### src/ui/HUD/PauseMenu.jsx · signatures only
```jsx
'use client';

import { QualityToggle } from '@/ui/HUD/QualityToggle';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './PauseMenu.module.css';

export function PauseMenu() { … }
```

### src/ui/HUD/PerfCounter.jsx · signatures only
```jsx
'use client';

import { useEffect, useState } from 'react';
import { perfStats } from '@/scene/core/perfStats';
import { useGameStore } from '@/store/useGameStore';
import styles from './PerfCounter.module.css';

const REFRESH_MS = 500;

export function PerfCounter() { … }k</dd></div>
      <div><dt>Preset</dt><dd>{quality}</dd></div>
    </dl>
  );
}
```

### src/ui/HUD/ProjectOverlay.jsx · signatures only
```jsx
'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectOverlay.module.css';

export function ProjectOverlay() { … }
```

### src/ui/HUD/QualityToggle.jsx · signatures only
```jsx
'use client';

import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';
import styles from './QualityToggle.module.css';

export function QualityToggle() { … }
```

### src/ui/HUD/SoundToggle.jsx · signatures only
```jsx
'use client';

import { useEffect } from 'react';
import { setAmbientSound } from '@/lib/ambientSoundscape';
import { useGameStore } from '@/store/useGameStore';
import styles from './SoundToggle.module.css';

export function SoundToggle() { … }
```

### src/ui/HUD/TourNavigator.jsx · signatures only
```jsx
'use client';

import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './TourNavigator.module.css';

export function TourNavigator({ isTouch }) { … }
```

### src/ui/Inspect/CvDownload.jsx · signatures only
```jsx
'use client';

import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PROFILE } from '@/data/cv';
import { useFileExists } from '@/ui/Inspect/useFileExists';
import styles from './Modal.module.css';

export function CvDownload() { … }
```

### src/ui/Inspect/CvModal.jsx · signatures only
```jsx
'use client';

import { PROFILE, SKILL_PILLARS, TIMELINE } from '@/data/cv';
import { CvDownload } from '@/ui/Inspect/CvDownload';
import { ModalShell } from '@/ui/Inspect/ModalShell';
import styles from './Modal.module.css';

function TimelineBody({ exhibit }) {
  return (
    <>
      <p className={styles.lead}>{exhibit.org}</p>
      <span className={styles.sectionLabel}>Milestones</span>
      <ul className={styles.list}>{exhibit.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <span className={styles.sectionLabel}>Core stack</span>
      <ul className={styles.tags}>{exhibit.stack.map((t) => <li key={t} className={styles.tag}>{t}</li>)}</ul>
    </>
  );
}

function SkillsBody() {
  return (
    <div className={styles.pillars}>
      {SKILL_PILLARS.map((p) => ( … )}
    </div>
  );
}

function ProfileBody() { … }

const EYEBROW = { about: 'Welcome', cvHeader: 'About & Career', skills: 'Skills & Architecture' };

export function CvModal({ exhibit }) { … }
```

### src/ui/Inspect/InspectLayer.jsx · signatures only
```jsx
'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { useGameStore } from '@/store/useGameStore';
import { CvModal } from '@/ui/Inspect/CvModal';
import { TheaterModal } from '@/ui/Inspect/TheaterModal';

export function InspectLayer() { … }
```

### src/ui/Inspect/ModalShell.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef } from 'react';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './Modal.module.css';

const FOCUSABLE = 'a[href], button:not([disabled]), input, video[controls], [tabindex]:not([tabindex="-1"])';

export function ModalShell({ labelId, eyebrow, title, accent, wide = false, children }) { … }
```

### src/ui/Inspect/TheaterModal.jsx · signatures only
```jsx
'use client';

import { ModalShell } from '@/ui/Inspect/ModalShell';
import { useVideoAvailability } from '@/ui/Inspect/useVideoAvailability';
import { VideoPlayer } from '@/ui/Inspect/VideoPlayer';
import styles from './Modal.module.css';
import playerStyles from './VideoPlayer.module.css';
import theater from './TheaterModal.module.css';

export function TheaterModal({ exhibit }) { … }
```

### src/ui/Inspect/VideoPlayer.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './VideoPlayer.module.css';

const fmt = (s) => ( … );

export function VideoPlayer({ src, poster, title }) { … }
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

### src/ui/Loading/LoadingProgress.jsx · signatures only
```jsx
'use client';

import { useProgress } from '@react-three/drei';
import { useGameStore } from '@/store/useGameStore';
import styles from './LoadingProgress.module.css';

function prettyAssetName(url) { … }

function assetKind(url = '') { … }

export function LoadingProgress() { … }
```

### src/ui/StartScreen/StartScreen.jsx · signatures only
```jsx
'use client';

import { LoadingProgress } from '@/ui/Loading/LoadingProgress';
import { PROFILE } from '@/data/cv';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './StartScreen.module.css';

export function StartScreen({ isTouch }) { … }
```

### src/utils/boxProjectUVs.js · signatures only
```js
export function boxProjectUVs(geometry, tileSize = 1, offset = [0, 0]) { … }
```

### src/utils/disposeObject3D.js · signatures only
```js
const TEXTURE_KEYS = [
  'map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap',
  'alphaMap', 'bumpMap', 'clearcoatNormalMap', 'sheenColorMap', 'transmissionMap',
];

export function disposeMaterial(material) { … }

export function disposeObject3D(root) { … }
```

### src/utils/fitDirectionalShadow.js · signatures only
```js
import * as THREE from 'three';

const corner = new THREE.Vector3();

export function fitDirectionalShadow(light, boxMin, boxMax, margin = 0.25) { … }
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
- omitted (budget): 78 files — see `[omitted]` in Structure
- too large: public/draco/draco_decoder.js (500 KB)
