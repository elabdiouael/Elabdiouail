# Project: Elabdiouail
_llm_extractor v3.0 · 2026-12-09 13:15 · 46 files · ~12,551 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget).

## Overview
**Stack:** Next.js 16, React 19, Three.js, R3F, Zustand
**Files:** jsx 63, js 32, css 11, md 3, json 3, yaml 1
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`next build` | start=`next start` | lint=`eslint` | assets:fetch=`NODE_USE_ENV_PROXY=1 node scripts/fetch-archviz-assets.mjs` · deps: @react-three/drei@10.7.9, @react-three/fiber@9.8.2, @react-three/postprocessing@3.2.2, @react-three/rapier@2.2.0, n8ao@2.1.1, next@16.5.1, postprocessing@6.39.6, react@19.3.1, react-dom@19.3.1, three@0.187.0, zustand@5.1.0 · devDeps: eslint, eslint-config-next

### Front routes
- pages: `/`

## Structure
```
Elabdiouail/
  .github/workflows/
    ai-context-map.yml
  public/ (2 files omitted)
  scripts/ (1 files omitted)
  src/
    app/
      layout.jsx
      page.jsx [sig]
      globals.css [omitted]
      page.module.css [omitted]
    components/
      Fallback/
        ProjectsList.jsx [sig]
        ProjectsList.module.css [omitted]
      HUD/
        ControlsBar.jsx [sig]
        Crosshair.jsx [sig]
        HUD.jsx [sig]
        PauseMenu.jsx [sig]
        ProjectOverlay.jsx [sig]
        QualityToggle.jsx [sig]
        TourNavigator.jsx [sig]
        … +6 files omitted
      Loading/
        LoadingProgress.jsx [sig]
        LoadingProgress.module.css [omitted]
      StartScreen/
        StartScreen.jsx [sig]
        StartScreen.module.css [omitted]
    config/
      assets.config.js
      interaction.config.js
      lighting.config.js
      player.config.js
      quality.config.js
      scene.config.js
    data/ (1 files omitted)
    hooks/
      useDeviceCapabilities.js [sig]
      useExhibitVideo.js [sig]
      useFocusRaycast.js [sig]
      useKeyboardControls.js [sig]
      useQualityPreset.js [sig]
    lib/
      createPBRMaterials.js [sig]
      createPlaceholderTexture.js [sig]
      createSculptedGeometries.js [sig]
      getExhibitViewpoint.js [sig]
      pointerLock.js [sig]
    scene/
      Exhibits/ (5 files omitted)
      Player/
        CameraController.jsx [sig]
        Player.jsx [omitted]
      Room/ (10 files omitted)
      architecture/ (8 files omitted)
      assets/
        ArchvizModel.jsx [sig]
        useArchvizModel.js [sig]
      exterior/ (6 files omitted)
      lighting/ (7 files omitted)
      materials/
        usePBRTextureSet.js [sig]
        … +5 files omitted
      postprocessing/ (1 files omitted)
      props/
        PortfolioTablet.jsx [sig]
        SedariBanquette.jsx [sig]
        WallPlate.jsx [sig]
        createArchPrintTexture.js [sig]
        salonPillowLayout.js
        CoffeeTableSet.jsx [omitted]
        CornerConsoleLamp.jsx [omitted]
        FramedPrint.jsx [omitted]
      Environment.jsx [omitted]
      Experience.jsx [omitted]
    store/
      useGameStore.js [sig]
    utils/
      boxProjectUVs.js [sig]
      disposeObject3D.js [sig]
      fitDirectionalShadow.js [sig]
      normalizeAndGroundModel.js [sig]
  README.md
  eslint.config.mjs
  next.config.mjs
  AGENTS.md [omitted]
  CLAUDE.md [omitted]
  jsconfig.json [omitted]
  package.json [omitted]
```

## Files

### README.md
````md
# The Gallery — Walkable 3D Architectural Portfolio

An explorable first-person 3D daylight art gallery built with **Next.js App Router**, **React Three Fiber**, **Rapier Physics**, **Zustand**, and **pure CSS Modules**.

Visitors walk freely inside a minimal architectural exhibition hall where engineering projects hang as framed works. Walking close to and looking at a frame activates its accent glow, ramps up its gallery spotlight, lazily streams its motion demo video onto the canvas surface, and slides in an editorial placard HUD.

## Features

- **First-Person Explore Mode:** Rapier `CapsuleCollider` body with yaw-relative `WASD` / Arrow movement, `Shift` sprint, `Space` jump, pointer-lock mouse look, and `Esc` pause menu.
- **Curated Guided Tour Mode:** Frame-rate-independent damped camera transitions (`THREE.MathUtils.damp`) across all wall exhibits plus the center curator desk, with seamless bidirectional Explore ↔ Tour camera/body handoff.
- **Single Center-Camera Focus Raycast & Global Single Video:** Throttled O(N) registry raycast (`useFocusRaycast`) and lazy HTML5 `VideoTexture` lifecycle (`useExhibitVideo`) swapping only after `canplay` with delayed disposal on unfocus.
- **Accessibility, Fallbacks & SEO:**
  - Server-prerendered semantic HTML catalogue (`ProjectsList`) always present for search engines and accessible anytime via **Classic view** or automatically when WebGL is unavailable.
  - Touch device detection promoting **Quick Tour** without requiring pointer lock.
  - Full `prefers-reduced-motion` support (instant tour camera cuts & instant CSS transitions).

## Tech Stack

- `next` (App Router, JavaScript `.js` / `.jsx`)
- `react`, `react-dom`
- `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`
- `zustand`
- Pure CSS Variables (`src/app/globals.css`) + CSS Modules (`*.module.css`)

## Customization

- **Add or edit projects:** Edit `src/data/projects.js` (`PROJECTS` and `ABOUT_EXHIBIT`). Adding a project object automatically mounts its 3D frame, spotlight, raycast target, Guided Tour stop, HUD overlay, and Classic HTML card.
- **Tune dimensions, palette, lighting, physics, or keybindings:**
  - `src/config/scene.config.js`
  - `src/config/player.config.js`
  - `src/config/interaction.config.js`

## Photoreal ArchViz Pipeline

- **Real CC0 assets (Poly Haven):** `npm run assets:fetch` runs `scripts/fetch-archviz-assets.mjs`. It queries the live API, downloads a 2K daylight HDRI, scanned PBR sets (oak floor 2K, plaster, limestone, walnut, linen, exterior plaster, terracotta) and 12 models, checks md5s, optimizes models with `gltf-transform` (Draco + WebP ≤1024px), and writes `public/assets/asset-manifest.json`. The Draco decoder is served locally from `public/draco/`.
- **Modules:** `src/scene/{assets,materials,lighting,architecture,props,exterior,postprocessing}` plus `src/utils` (`normalizeAndGroundModel`, `boxProjectUVs`, `fitDirectionalShadow`, `disposeObject3D`).
- **Config:** `src/config/assets.config.js`, `lighting.config.js`, `quality.config.js` (Ultra/Balanced presets, toggled in the Esc menu).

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

### src/app/layout.jsx
```jsx
import { Geist, Geist_Mono } from 'next/font/google';
import { ABOUT_EXHIBIT } from '@/data/projects';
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
  title: `The Gallery — ${ABOUT_EXHIBIT.title} | 3D Architectural Portfolio`,
  description:
    'Walkable first-person 3D architectural art gallery showcasing full-stack web engineering, interactive WebGL systems, and developer tooling.',
  keywords: [
    '3D Portfolio',
    'Full-Stack Developer',
    'Next.js',
    'React Three Fiber',
    'Three.js',
    'WebGL',
    ABOUT_EXHIBIT.title,
  ],
  authors: [{ name: ABOUT_EXHIBIT.title }],
  openGraph: {
    title: `The Gallery — ${ABOUT_EXHIBIT.title}`,
    description:
      'Step inside a daylight architectural gallery where full-stack engineering projects hang as interactive framed works.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `The Gallery — ${ABOUT_EXHIBIT.title}`,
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
import { ProjectsList } from '@/components/Fallback/ProjectsList';
import { HUD } from '@/components/HUD/HUD';
import { StartScreen } from '@/components/StartScreen/StartScreen';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useGameStore } from '@/store/useGameStore';
import styles from './page.module.css';

const Experience = dynamic(() => import('@/scene/Experience'), {
  ssr: false,
});

export default function GalleryPage() { … }
```

### src/components/Fallback/ProjectsList.jsx · signatures only
```jsx
'use client';

import { ABOUT_EXHIBIT, PROJECTS } from '@/data/projects';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectsList.module.css';

export function ProjectsList({ isVisible, hasWebGL }) { … }
```

### src/components/HUD/ControlsBar.jsx · signatures only
```jsx
'use client';

import { useGameStore } from '@/store/useGameStore';
import styles from './ControlsBar.module.css';

export function ControlsBar({ isTouch }) { … }
```

### src/components/HUD/Crosshair.jsx · signatures only
```jsx
'use client';

import { getExhibitById } from '@/data/projects';
import { useGameStore } from '@/store/useGameStore';
import styles from './Crosshair.module.css';

export function Crosshair() { … }
```

### src/components/HUD/HUD.jsx · signatures only
```jsx
'use client';

import { ControlsBar } from '@/components/HUD/ControlsBar';
import { Crosshair } from '@/components/HUD/Crosshair';
import { PauseMenu } from '@/components/HUD/PauseMenu';
import { ProjectOverlay } from '@/components/HUD/ProjectOverlay';
import { TourNavigator } from '@/components/HUD/TourNavigator';

export function HUD({ isTouch }) { … }
```

### src/components/HUD/PauseMenu.jsx · signatures only
```jsx
'use client';

import { QualityToggle } from '@/components/HUD/QualityToggle';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './PauseMenu.module.css';

export function PauseMenu() { … }
```

### src/components/HUD/ProjectOverlay.jsx · signatures only
```jsx
'use client';

import { getExhibitById } from '@/data/projects';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectOverlay.module.css';

export function ProjectOverlay() { … }
```

### src/components/HUD/QualityToggle.jsx · signatures only
```jsx
'use client';

import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';
import styles from './QualityToggle.module.css';

export function QualityToggle() { … }
```

### src/components/HUD/TourNavigator.jsx · signatures only
```jsx
'use client';

import { TOUR_STOPS } from '@/data/projects';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './TourNavigator.module.css';

export function TourNavigator({ isTouch }) { … }
```

### src/components/Loading/LoadingProgress.jsx · signatures only
```jsx
'use client';

import { useProgress } from '@react-three/drei';
import styles from './LoadingProgress.module.css';

function prettyAssetName(url) { … }

function assetKind(url = '') { … }

export function LoadingProgress() { … }
```

### src/components/StartScreen/StartScreen.jsx · signatures only
```jsx
'use client';

import { useProgress } from '@react-three/drei';
import { LoadingProgress } from '@/components/Loading/LoadingProgress';
import { ABOUT_EXHIBIT } from '@/data/projects';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './StartScreen.module.css';

export function StartScreen({ isTouch }) { … }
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
  hdri: '/assets/hdri/bellapais_abbey_ruins_2k.hdr',

  textures: {
    floorOak: pbrSet('wood_floor', '2k', [0.217, 0.117, 0.055]),
    tadelakt: pbrSet('plastered_wall', '1k', [0.435, 0.392, 0.334]),
    limestone: pbrSet('marble_01', '1k', [0.443, 0.337, 0.194]),
    cedar: pbrSet('european_walnut_veneer_04', '1k'),
    linen: pbrSet('rough_linen', '1k'),
    exteriorPlaster: pbrSet('patterned_clay_plaster', '1k', [0.376, 0.283, 0.215]),
    patioTiles: pbrSet('terracotta_floor_tiles', '1k', [0.075, 0.02, 0.01]),
  },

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

  modelEnvMapIntensity: 1.0,
};
```

### src/config/interaction.config.js
```js
export const INTERACTION_CONFIG = {
  focusDistance: 6.0,
  raycastIntervalMs: 100,

  frameEmissiveIdle: 0.0,
  frameEmissiveFocused: 0.62,
  emissiveLerpSpeed: 7.5,
  spotlightLerpSpeed: 6.5,

  videoReleaseDelayMs: 650,

  tour: {
    wallViewingDistance: 3.15,
    wallCameraHeightOffset: -0.38,
    deskViewingOffset: [0, 0.58, 2.55],
    positionDampLambda: 3.8,
    targetDampLambda: 5.0,
  },

  placeholderTexture: {
    width: 1024,
    height: 612,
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
  },
};
```

### src/config/lighting.config.js
```js
export const LIGHTING_CONFIG = {
  renderer: {
    exposure: 0.98,
  },

  environment: {
    intensity: 0.5,
    backgroundIntensity: 0.85,
    backgroundBlurriness: 0.02,
    rotationY: 1.9,
  },

  fill: {
    ambientIntensity: 0.08,
    ambientColor: '#fff6ea',
    hemisphereIntensity: 0.42,
    hemisphereSky: '#dfeafb',
    hemisphereGround: '#d9c0a0',
  },

  sun: {
    color: '#ffe2c4',
    intensity: 3.1,
    direction: [14, 13, 10],
    distance: 40,
    target: [0, 0, 0.5],
    shadowBounds: { min: [-11.6, -0.1, -12.6], max: [11.6, 6.9, 12.6] },
    shadowMargin: 0.4,
    shadowBias: -0.00035,
    shadowNormalBias: 0.028,
  },

  windowPortals: {
    color: '#eef2ff',
    intensity: 3.2,
    skylightIntensity: 2.4,
    inset: 0.06,
    portals: [
      { key: 'south', pos: [0, 2.485, 12.0], normal: [0, 0, -1], size: [4.5, 2.45], tier: 'balanced' },
      { key: 'west', pos: [-11.0, 1.995, 0], normal: [1, 0, 0], size: [2.08, 3.6], tier: 'balanced' },
      { key: 'east', pos: [11.0, 1.995, 0], normal: [-1, 0, 0], size: [2.08, 3.6], tier: 'balanced' },
      { key: 'salonW', pos: [-5.6, 2.485, 8.9], normal: [1, 0, 0], size: [2.4, 2.45], tier: 'ultra' },
      { key: 'salonE', pos: [5.6, 2.485, 8.9], normal: [-1, 0, 0], size: [2.4, 2.45], tier: 'ultra' },
      { key: 'north', pos: [1.2, 4.425, -12.0], normal: [0, 0, 1], size: [4.7, 2.35], tier: 'ultra' },
      { key: 'stair', pos: [-5.6, 2.925, -8.9], normal: [1, 0, 0], size: [2.3, 5.0], tier: 'ultra' },
    ],
    skylight: { pos: [0, 6.25, 0], size: [6.0, 7.2] },
  },

  practicals: {
    warmColor: '#ffc887',
    chandelier: { pos: [0.5, 4.7, 0.8], intensity: 2.0, distance: 16, decay: 1.8, color: '#ffd9a3' },
    sedariLamps: { positions: [[-4.8, 1.05, 11.15], [4.8, 1.05, 11.15]], intensity: 1.85, distance: 8.5, decay: 2 },
    soffit: { pos: [2.2, 2.35, -9.4], intensity: 1.1, distance: 9.5, decay: 1.9, color: '#ffddb0' },
    deskLamp: {
      offset: [-0.64, 0.33, -0.18],
      intensity: 2.4,
      angle: 0.75,
      penumbra: 0.85,
      distance: 3.2,
      decay: 2,
      aimOffset: [0.35, -0.6, 0.3],
    },
    recessedSpots: {
      intensity: 9,
      angle: 0.55,
      penumbra: 0.9,
      distance: 5.5,
      decay: 2,
      positions: [[-2.6, 4.27, 7.8], [2.6, 4.27, 7.8], [-2.6, 4.27, 10.8], [2.6, 4.27, 10.8]],
    },
  },

  sunbeams: {
    color: '#fff2d4',
    opacity: 0.05,
    fresnelPower: 1.75,
    beams: [
      { pos: [-0.8, 3.1, -0.4], rot: [0.34, 0.12, 0.36], args: [1.5, 2.7, 6.4] },
      { pos: [1.2, 3.1, 0.9], rot: [0.34, 0.12, 0.36], args: [1.3, 2.4, 6.2] },
      { pos: [3.2, 2.1, 8.6], rot: [0.22, 0.0, 0.62], args: [0.85, 1.7, 5.2] },
      { pos: [-0.4, 2.1, 9.8], rot: [-0.52, 0.0, 0.25], args: [1.1, 2.0, 4.8] },
    ],
  },

  dust: {
    color: '#fff4dc',
    size: 0.018,
    opacity: 0.5,
    driftSpeed: 0.06,
    driftAmplitude: 0.35,
    volumes: [
      { center: [0, 3.0, 0], size: [5.5, 5.5, 6.5] },
      { center: [1.0, 1.9, 9.2], size: [7, 3.2, 4] },
    ],
  },
};
```

### src/config/player.config.js
```js
export const PLAYER_CONFIG = {
  spawnPosition: [3.45, 0.88, 10.05],
  initialYaw: 0.52,
  initialPitch: -0.04,

  walkSpeed: 4.6,
  sprintSpeed: 7.0,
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
    maxDpr: 2,
    shadowMapSize: 4096,
    shadowRadius: 3,
    aoHalfRes: false,
    aoSamples: 16,
    aoDenoiseSamples: 8,
    windowPortalLights: true,
    allWindowPortals: true,
    dustCount: 900,
    practicalSpots: true,
  },
  balanced: {
    label: 'Balanced',
    maxDpr: 1.25,
    shadowMapSize: 2048,
    shadowRadius: 2,
    aoHalfRes: true,
    aoSamples: 8,
    aoDenoiseSamples: 4,
    windowPortalLights: true,
    allWindowPortals: false,
    dustCount: 350,
    practicalSpots: false,
  },
};

export const QUALITY_CONFIG = {
  defaultPreset: 'ultra',
  storageKey: 'gallery-quality-preset',
  degradedDpr: 1,
};
```

### src/config/scene.config.js
```js
const HOUSE_WIDTH = 22.0;
const HOUSE_DEPTH = 24.0;
const PATIO_WIDTH = 11.2;
const PATIO_DEPTH = 11.6;

const DOUBLE_HEIGHT = 6.2;
const WING_HEIGHT = 4.3;
const MEZZANINE_Y = 2.75;
const MEZZANINE_SLAB = 0.2;

const WALL_THICKNESS = 0.36;
const FLOOR_THICKNESS = 0.4;
const CEILING_THICKNESS = 0.32;

const HALF_HOUSE_W = HOUSE_WIDTH / 2;
const HALF_HOUSE_D = HOUSE_DEPTH / 2;
const HALF_PATIO_W = PATIO_WIDTH / 2;
const HALF_PATIO_D = PATIO_DEPTH / 2;

const FRAME_MOUNT_PROUD = 0.045;

export const SCENE_CONFIG = {
  dpr: [1, 2],
  cameraFov: 52,
  cameraNear: 0.15,
  cameraFar: 140,

  room: {
    width: HOUSE_WIDTH,
    depth: HOUSE_DEPTH,
    height: DOUBLE_HEIGHT,
    wingHeight: WING_HEIGHT,
    halfWidth: HALF_HOUSE_W,
    halfDepth: HALF_HOUSE_D,
    patioHalfWidth: HALF_PATIO_W,
    patioHalfDepth: HALF_PATIO_D,
    wallThickness: WALL_THICKNESS,
    floorThickness: FLOOR_THICKNESS,
    ceilingThickness: CEILING_THICKNESS,
    baseboardHeight: 0.14,
    baseboardDepth: 0.028,
  },

  floorLayers: {
    subfloorTopY: 0.0,
    subfloorThickness: 0.06,
    woodThickness: 0.006,
    woodTopY: 0.006,
    stoneTopY: 0.0,
    trimWidth: 0.045,
    trimHeight: 0.0075,
    zelligeThickness: 0.004,
    zelligeTopY: 0.004,
    rugThickness: 0.014,
    rugBaseY: 0.0065,
    stoneZone: { width: 9.2, depth: 10.0, centerZ: -0.4 },
    inlayStripWidth: 0.24,
    woodTileMeters: 2.4,
    stoneTileMeters: 2.0,
  },

  rug: {
    bevelStart: 0.94,
    roughness: 0.94,
    sheen: 0.45,
    sheenRoughness: 0.8,
    sheenColor: '#efe3cf',
    normalScale: 0.3,
    tasselCount: 40,
    tasselLength: 0.11,
    tasselWidth: 0.018,
    tasselThickness: 0.005,
    tasselColor: '#e5dac6',
  },

  mezzanine: {
    floorY: MEZZANINE_Y,
    slabThickness: MEZZANINE_SLAB,
    deckMinX: -3.2,
    deckMaxX: HALF_PATIO_W,
    deckMinZ: -HALF_HOUSE_D,
    deckMaxZ: -6.8,
    landingMinX: -HALF_PATIO_W,
    landingMaxX: -3.2,
    landingMinZ: -HALF_HOUSE_D,
    landingMaxZ: -9.8,
    railHeight: 1.04,
    stairMinX: -5.15,
    stairMaxX: -3.3,
    stairStartZ: -5.6,
    stairEndZ: -9.8,
    stepCount: 16,
  },

  skylight: {
    width: 6.2,
    depth: 7.4,
    wellHeight: 0.46,
    louverCount: 9,
    louverThickness: 0.09,
    louverHeight: 0.24,
    glassThickness: 0.04,
  },

  salon: {
    centerZ: 8.9,
    minZ: HALF_PATIO_D,
    maxZ: HALF_HOUSE_D,
    benchDepth: 1.05,
    seatHeight: 0.44,
    woodBaseHeight: 0.16,
    mattressHeight: 0.28,
    backrestHeight: 0.44,
    tableSize: [2.1, 0.38, 1.25],
    rugSize: [7.4, 4.3],
    tableZ: 9.2,
    consoleZ: 11.38,
    mainBenchGlbPillows: [
      { x: -1.5, slot: 'pillowChevron', yaw: 0.12 },
      { x: 3.62, slot: 'pillowStripe', yaw: -0.3 },
    ],
  },

  wallMounts: {
    leftX: -HALF_HOUSE_W + FRAME_MOUNT_PROUD,
    rightX: HALF_HOUSE_W - FRAME_MOUNT_PROUD,
    northZ: -HALF_HOUSE_D + FRAME_MOUNT_PROUD,
    southZ: HALF_HOUSE_D - FRAME_MOUNT_PROUD,
    centerY: 2.04,
    frontRowZ: 3.35,
    backRowZ: -3.35,
    leftRotation: [0, Math.PI / 2, 0],
    rightRotation: [0, -Math.PI / 2, 0],
  },

  frame: {
    canvasWidth: 2.76,
    canvasHeight: 1.66,
    borderThickness: 0.085,
    borderDepth: 0.09,
    matPadding: 0.11,
    backingOffset: -0.02,
    canvasOffset: 0.022,
    plaqueOffsetY: -1.09,
    plaqueWidth: 0.72,
    plaqueHeight: 0.18,
    plaqueDepth: 0.016,
  },

  desk: {
    position: [0, 0, 0.2],
    rotation: [0, 0, 0],
    pedestalWidth: 1.74,
    pedestalHeight: 0.94,
    pedestalDepth: 0.94,
    plinthWidth: 1.86,
    plinthHeight: 0.08,
    plinthDepth: 1.06,
    topSlabThickness: 0.068,
    placardWidth: 0.96,
    placardHeight: 0.036,
    placardDepth: 0.58,
    placardTilt: 0.2,
    focusTargetY: 1.12,
  },

  microDetails: {
    switchSize: [0.08, 0.12],
    outletSize: [0.08, 0.12],
    plateDepth: 0.008,
    plateColor: '#f3efe6',
    socketColor: '#5a554e',
    plates: [
      { type: 'switch', pos: [-6.3, 1.1, -5.62], yaw: 0 },
      { type: 'outlet', pos: [-6.8, 0.3, -5.62], yaw: 0 },
      { type: 'switch', pos: [6.3, 1.1, 5.62], yaw: Math.PI },
      { type: 'outlet', pos: [6.8, 0.3, 5.62], yaw: Math.PI },
      { type: 'switch', pos: [-6.3, 1.1, 5.62], yaw: Math.PI },
      { type: 'outlet', pos: [6.8, 0.3, -5.62], yaw: 0 },
    ],
    nicheSize: [0.56, 0.7],
    nicheFrame: 0.07,
    nicheProud: 0.05,
    nicheBackColor: '#e9dcc6',
    uplightColor: '#ffc887',
    uplightGlow: 0.22,
    ledStripIntensity: 2.6,
    niches: [
      { pos: [-5.42, 1.75, 0], yaw: Math.PI / 2 },
      { pos: [5.42, 1.75, 0], yaw: -Math.PI / 2 },
    ],
    printSize: [0.5, 0.68],
    printFrame: 0.025,
    printDepth: 0.025,
    printFrameColor: '#b48b62',
    printPixels: [512, 696],
    printInk: '#2b2a27',
    printPaper: '#f6f1e6',
    printAccents: ['#0e5b47', '#1e3a8a', '#b85c3a', '#d9c7a5'],
    prints: [
      { pos: [-5.78, 1.8, 0], yaw: -Math.PI / 2, variant: 0 },
      { pos: [5.78, 1.8, 0], yaw: Math.PI / 2, variant: 1 },
    ],
  },

  railing: {
    postSize: 0.054,
    rodRadius: 0.017,
    plateSize: 0.13,
    plateThickness: 0.01,
    treadThickness: 0.075,
    treadBevel: 0.012,
    stringerOffset: 0.55,
    bracketWidth: 0.07,
    bracketHeight: 0.06,
  },

  recessedCan: {
    trimRadius: 0.1,
    baffleRadius: 0.075,
    depth: 0.035,
    lensInset: 0.004,
    lensRadius: 0.05,
    trimColor: '#f4f1ea',
    baffleColor: '#26231f',
    lensEmissive: '#ffd9a0',
    lensIntensity: 3.2,
  },

  tablet: {
    bezel: 0.026,
    bezelColor: '#1f2227',
    bezelMetalness: 0.8,
    bezelRoughness: 0.3,
    pixelScale: 2,
    screenGlow: 0.015,
    glassGap: 0.0035,
    glassOpacity: 0.08,
    glassEnvIntensity: 1.6,
  },

  colors: {
    background: '#dce7f3',
    fog: '#eae3d6',
    wall: '#f2eadc',
    wallWarmAccent: '#ebe0ce',
    wallArchTrim: '#dfd2be',
    ceiling: '#f8f4ec',
    cedarWood: '#6d4528',
    cedarDark: '#4a2e1a',
    oakLight: '#b9936a',
    wroughtIron: '#1d1f23',
    darkBronze: '#26221f',
    brass: '#c9a152',
    zelligeEmerald: '#0a5c46',
    zelligeBlue: '#1e3a8a',
    terracotta: '#b85c3a',
    linenCurtain: '#f6f1e7',
    skylightGlass: '#e8f3ff',
    floor: '#e6dccb',
    floorOakAlbedo: '#c9a074',
    limestoneAlbedo: '#d9c9ad',
    floorInlay: '#c6a05c',
    baseboard: '#d6c8b2',
    deskBody: '#efe6d8',
    deskTop: '#5f3b22',
    upholsteryBack: '#e8dfd0',
    upholsterySeat: '#ece4d6',
    bookCharcoal: '#2a2f36',
    bookIvory: '#f3ede1',
    frameIdle: '#26211d',
    frameMat: '#fbf9f4',
    plaque: '#e6dccb',
    accentBlue: '#1e3a8a',
    accentEmerald: '#047857',
    skyLightColor: '#fffaf0',
    groundBounceColor: '#d9c0a0',
    sunColor: '#ffefd0',
    exteriorGround: '#d8cbb7',
    exteriorGrass: '#5c7548',
    oliveFoliage: '#546b42',
    bougainvillea: '#b52b5e',
  },

  materials: {
    wallRoughness: 0.78,
    floorRoughness: 0.42,
    floorMetalness: 0.04,
    woodRoughness: 0.4,
    ironMetalness: 0.85,
    ironRoughness: 0.34,
    frameRoughness: 0.34,
    frameMetalness: 0.2,
    deskRoughness: 0.55,
  },

  fog: {
    density: 0.011,
  },

  props: {
    hallPlants: [
      { slot: 'plantBushy', height: 1.75, pos: [-4.85, 4.95], yaw: 0.4 },
      { slot: 'plantTall', height: 1.45, pos: [4.85, 4.95], yaw: 2.2 },
      { slot: 'plantTall', height: 1.5, pos: [-4.85, -4.95], yaw: 1.1 },
      { slot: 'plantBushy', height: 1.7, pos: [4.85, -4.95], yaw: 3.4 },
    ],
    nicheVaseHeight: 0.5,
    nicheSmallPlantHeight: 0.34,
    jugHeight: 0.24,
    shelfVaseHeight: 0.3,
    shelfBooksHeight: 0.26,
    shelfBrassVaseHeight: 0.34,
    deskVaseHeight: 0.34,
    deskBooksHeight: 0.24,
    teapotHeight: 0.2,
    teaCupHeight: 0.07,
    sugarBowlHeight: 0.1,
    lanternHeight: 0.42,
    floorBrassVaseHeight: 0.72,
    pillowHeight: 0.46,
  },

  windows: {
    frameExtraDepth: 0.05,
    frameBar: 0.066,
    mullion: 0.05,
  },

  glass: {
    color: '#f1f7ff',
    transmission: 0.88,
    ior: 1.5,
    roughness: 0.05,
    thickness: 0.02,
    metalness: 0,
    specularIntensity: 1,
    envMapIntensity: 1.2,
  },

  exterior: {
    groundSize: 104,
    groundTopY: -0.12,
    terraceTopY: -0.04,
    terraceThickness: 0.08,
    patioTileMeters: 1.6,
    plasterTileMeters: 3.0,
    plasterColor: '#d8a77c',
    patioColor: '#c27552',
    copingColor: '#e8dccb',
    hedgeColor: '#3f5931',
    poolColor: '#1d6570',
    wallHeight: 3.1,
    shrubHeights: [1.5, 1.9],
    oliveCanopyHeight: 2.6,
    oliveCanopyLift: 1.25,
  },

  walls: {
    plasterTileMeters: 2.2,
    plasterNormalScale: 0.55,
    plasterRoughness: 0.95,
    plasterAoIntensity: 0.6,
    dadoHeight: 0.94,
    dadoCenterY: 0.62,
    dadoProud: 0.012,
    zelligeTileMeters: 0.94,
    capMouldingY: 1.115,
    capMouldingHeight: 0.05,
    capMouldingProud: 0.03,
    beadHeight: 0.018,
    beadProud: 0.02,
  },

  fabric: {
    sheen: 0.85,
    sheenRoughness: 0.55,
    sheenColor: '#fffaf0',
    upholsteryNormalScale: 0.7,
    curtainNormalScale: 0.5,
    curtainTransmission: 0,
    curtainThickness: 0.004,
  },

  zellige: {
    textureSize: 1024,
    tilesPerSide: 16,
    groutWidth: 0.05,
    bevelWidth: 0.1,
    tiltMinDeg: 2,
    tiltMaxDeg: 4,
    roughness: 0.16,
    groutRoughness: 0.92,
    clearcoat: 0.92,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.3,
    normalScale: 1.0,
    palette: [
      [13, 94, 74],
      [18, 112, 88],
      [22, 84, 70],
      [232, 224, 206],
      [221, 211, 191],
      [28, 62, 118],
    ],
    groutColor: [202, 193, 178],
  },

  lighting: {
    exhibitSpotIdleIntensity: 0.55,
    exhibitSpotFocusedIntensity: 2.2,
    exhibitSpotAngle: 0.54,
    exhibitSpotPenumbra: 0.78,
    exhibitSpotDistance: 8.0,
    exhibitSpotOffsetUp: 1.95,
    exhibitSpotOffsetOut: 1.5,
  },

  postprocessing: {
    aoRadius: 0.55,
    aoIntensity: 2.1,
    aoDistanceFalloff: 0.6,
    aoDenoiseRadius: 12,
    aoColor: '#2e241b',
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.22,
    bloomRadius: 0.6,
    vignetteOffset: 0.36,
    vignetteDarkness: 0.3,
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

### src/hooks/useExhibitVideo.js · signatures only
```js
'use client';

import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

let activeGlobalVideo = null;

function releaseVideoResources(entry) { … }

export function useExhibitVideo(videoUrl, isFocused) { … }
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
import { getExhibitById } from '@/data/projects';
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

export function openFocusedExhibitLink() { … }

export function useKeyboardControls() { … }
```

### src/hooks/useQualityPreset.js · signatures only
```js
import { QUALITY_PRESETS } from '@/config/quality.config';
import { useGameStore } from '@/store/useGameStore';

export function useQualityPreset() { … }
```

### src/lib/createPBRMaterials.js · signatures only
```js
import * as THREE from 'three';

const baseCanvasCache = new Map();
const textureBundleCache = new Map();

function hash2D(ix, iy, seed = 1) { … }

function tileableValueNoise(u, v, period, seed) { … }

function fbmTileable(u, v, basePeriod, octaves, seed) { … }

function heightToNormalCanvas(heightData, size, strength = 2.0) { … }

function makeTexture(canvas, repeatX, repeatY, isColor, clamp = false) { … }

function getOrCreateCanvases(baseKey, builder) { … }

function buildBundle(baseKey, repeatX, repeatY, builder, clamp = false) { … }

export function getTadelaktPBR(repeatX = 3, repeatY = 2) { … }

export function getWoodPBR(repeatX = 4, repeatY = 8, dark = false) { … }

export function getRugPBR() { … }

export function getKilimPBR() { … }

export function getStuccoFriezePBR(repeatX = 5, repeatY = 1) { … }
```

### src/lib/createPlaceholderTexture.js · signatures only
```js
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

export function createPlaceholderTexture(project, { pixelScale = 1, anisotropy = 4 } = {}) { … }
```

### src/lib/createSculptedGeometries.js · signatures only
```js
import * as THREE from 'three';

export function createPlushCushionGeometry(
  width = 0.5,
  height = 0.44,
  thickness = 0.18,
  seed = 1
) { … }

export function createFloorPoufGeometry(width = 0.76, height = 0.34, depth = 0.76) { … }

export function createDrapedCurtainGeometry(
  width = 0.68,
  height = 3.4,
  foldCount = 6,
  tieSide = 0
) { … }

export function createBotanicalLeafGeometry(
  length = 0.52,
  maxWidth = 0.2,
  archDrop = 0.14
) { … }

export function createBeveledRugGeometry(width, depth, thickness = 0.018) { … }
```

### src/lib/getExhibitViewpoint.js · signatures only
```js
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

const BASE_FORWARD = new THREE.Vector3(0, 0, 1);

export function getExhibitViewpoint(exhibit) { … }
```

### src/lib/pointerLock.js · signatures only
```js
export function requestGalleryPointerLock() { … }

export function releaseGalleryPointerLock() { … }
```

### src/scene/Player/CameraController.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { TOUR_STOPS } from '@/data/projects';
import { openFocusedExhibitLink } from '@/hooks/useKeyboardControls';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import {
  releaseGalleryPointerLock,
  requestGalleryPointerLock,
} from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';

function clampWalkableXZ(x, z) { … }

export function CameraController({ bodyRef }) { … }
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

### src/scene/props/PortfolioTablet.jsx · signatures only
```jsx
'use client';

import { forwardRef, useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ABOUT_EXHIBIT } from '@/data/projects';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';

export const PortfolioTablet = forwardRef(function PortfolioTablet({ position, isFocused }, trimMaterialRef) { … });
```

### src/scene/props/SedariBanquette.jsx · signatures only
```jsx
'use client';

import { RoundedBox } from '@react-three/drei';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { UpholsteryMaterial } from '@/scene/materials/UpholsteryMaterial';

export function SedariBanquette({
  position,
  rotation = [0, 0, 0],
  length,
  kilimPBR,
  cushionGeos,
  pillowLayout,
  glbPillows = [],
}) { … }
```

### src/scene/props/WallPlate.jsx · signatures only
```jsx
'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

export function WallPlate({ position, rotation, type = 'switch' }) { … }
```

### src/scene/props/createArchPrintTexture.js · signatures only
```js
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

export function createArchPrintTexture(variant = 0) { … }
```

### src/scene/props/salonPillowLayout.js
```js
export const MAIN_BENCH_PILLOWS = [
  { x: -3.55, yOffset: 0.21, zOffset: 0.23, tiltX: -0.22, yaw: 0.26, roll: -0.05, geoIdx: 0, color: '#e6dccb' },
  { x: -3.05, yOffset: 0.18, zOffset: 0.31, tiltX: -0.28, yaw: 0.14, roll: 0.04, geoIdx: 1, color: '#1b3564', velvet: true, sheenColor: '#6f8ec9' },
  { x: -2.05, yOffset: 0.21, zOffset: 0.22, tiltX: -0.2, yaw: -0.08, roll: 0.03, geoIdx: 0, color: '#ede4d5' },
  { x: -0.35, yOffset: 0.15, zOffset: 0.26, tiltX: -0.24, yaw: 0.05, roll: 0.02, geoIdx: 2, color: '#0e5240', velvet: true, sheenColor: '#56a38c' },
  { x: 0.78, yOffset: 0.21, zOffset: 0.22, tiltX: -0.21, yaw: 0.11, roll: -0.04, geoIdx: 0, color: '#e8decb' },
  { x: 1.32, yOffset: 0.18, zOffset: 0.3, tiltX: -0.27, yaw: -0.15, roll: 0.05, geoIdx: 1, color: '#a84e2e', velvet: true, sheenColor: '#e08e6e' },
  { x: 2.55, yOffset: 0.21, zOffset: 0.22, tiltX: -0.22, yaw: -0.1, roll: 0.03, geoIdx: 0, color: '#ebe2d3' },
  { x: 3.12, yOffset: 0.18, zOffset: 0.3, tiltX: -0.28, yaw: -0.24, roll: -0.05, geoIdx: 1, color: '#1b3564', velvet: true, sheenColor: '#6f8ec9' },
];

export const SIDE_BENCH_PILLOWS = [
  { x: -1.25, yOffset: 0.21, zOffset: 0.23, tiltX: -0.22, yaw: 0.22, roll: -0.04, geoIdx: 0, color: '#eae1d2' },
  { x: -0.78, yOffset: 0.18, zOffset: 0.31, tiltX: -0.28, yaw: 0.1, roll: 0.05, geoIdx: 3, color: '#ffffff', kilim: true },
  { x: 0.18, yOffset: 0.16, zOffset: 0.26, tiltX: -0.25, yaw: -0.06, roll: -0.03, geoIdx: 2, color: '#1b3564', velvet: true, sheenColor: '#6f8ec9' },
  { x: 1.05, yOffset: 0.21, zOffset: 0.22, tiltX: -0.2, yaw: -0.14, roll: 0.04, geoIdx: 0, color: '#e5dac7' },
  { x: 1.42, yOffset: 0.17, zOffset: 0.32, tiltX: -0.3, yaw: -0.32, roll: -0.06, geoIdx: 1, color: '#0e5240', velvet: true, sheenColor: '#56a38c' },
];
```

### src/store/useGameStore.js · signatures only
```js
import { create } from 'zustand';
import { QUALITY_CONFIG, QUALITY_PRESETS } from '@/config/quality.config';
import { TOUR_STOPS } from '@/data/projects';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';

function readStoredQuality() { … }

export const useGameStore = create((set, get) => ( … ));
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
- omitted (budget): 67 files — see `[omitted]` in Structure
- too large: public/draco/draco_decoder.js (500 KB)
