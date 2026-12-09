# Project: Elabdiouail
_llm_extractor v3.0 · 2026-12-09 12:46 · 43 files · ~11,709 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget).

## Overview
**Stack:** Next.js 16, React 19, Three.js, R3F, Zustand
**Files:** jsx 31, js 16, css 9, md 3, json 2, yaml 1
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`next build` | start=`next start` | lint=`eslint` · deps: @react-three/drei@10.7.9, @react-three/fiber@9.8.2, @react-three/postprocessing@3.2.2, @react-three/rapier@2.2.0, n8ao@2.1.1, next@16.5.1, postprocessing@6.39.6, react@19.3.1, react-dom@19.3.1, three@0.187.0, zustand@5.1.0 · devDeps: eslint, eslint-config-next

### Front routes
- pages: `/`

## Structure
```
Elabdiouail/
  .github/workflows/
    ai-context-map.yml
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
        TourNavigator.jsx [sig]
        … +5 files omitted
      StartScreen/
        StartScreen.jsx [sig]
        StartScreen.module.css [omitted]
    config/
      interaction.config.js
      player.config.js
      scene.config.js
    data/
      projects.js
    hooks/
      useDeviceCapabilities.js [sig]
      useExhibitVideo.js [sig]
      useFocusRaycast.js [sig]
      useKeyboardControls.js [sig]
    lib/
      createPBRMaterials.js [sig]
      createPlaceholderTexture.js [sig]
      createSculptedGeometries.js [sig]
      getExhibitViewpoint.js [sig]
      pointerLock.js [sig]
    scene/
      Exhibits/
        ExhibitSpotlight.jsx [sig]
        ExhibitsManager.jsx [sig]
        FrameBorder.jsx [sig]
        FrameCanvas.jsx [sig]
        ProjectFrame.jsx [sig]
      Player/
        CameraController.jsx [sig]
        Player.jsx [sig]
      Room/
        GalleryRoom.jsx [sig]
        … +8 files omitted
      Environment.jsx [sig]
      Experience.jsx [sig]
      Lighting.jsx [sig]
      PostProcessing.jsx [sig]
      VolumetricSunbeams.jsx [sig]
    store/
      useGameStore.js [sig]
  AGENTS.md
  CLAUDE.md
  README.md
  eslint.config.mjs
  next.config.mjs
  jsconfig.json [omitted]
  package.json [omitted]
```

## Files

### AGENTS.md
```md
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- >>> AI_CONTEXT_MAP_RULE >>> -->
# 3dportfolio-main — Navigation & Context Rule

A lightweight, auto-updated map of this repository is maintained at `.context/PROJECT_MAP.md` (stack overview, API endpoints, frontend routes, data models, directory tree, and function signatures).

## Mandatory Workflow
1. **Read the map first:** Before running broad searches (`grep`, `find_by_name`, or listing directories) to locate files, endpoints, or symbols, read `.context/PROJECT_MAP.md`.
2. **Surgical file reads:** Use the map to identify the exact target files, then open ONLY those files. Do not read unrelated files.
3. **Trust disk over map:** `.context/PROJECT_MAP.md` refreshes automatically before commits (and in CI if enabled). If a file was modified during the current session, always trust the actual file on disk.
4. **Stay lean:** Do not regenerate full codebase dumps or commit secrets/credentials. Only update `.context/PROJECT_MAP.md` manually if major files/endpoints were added and no hook/CI ran.
<!-- <<< AI_CONTEXT_MAP_RULE <<< -->
```

### CLAUDE.md
```md
# CLAUDE.md — Project Rules ("The Gallery" 3D Portfolio)

## Non-negotiable rules
1. **Next.js App Router**, JavaScript (`.jsx` / `.js`). No TypeScript unless explicitly requested.
2. **Styling: pure CSS + CSS Modules (`*.module.css`) only.** Never install or use Tailwind, styled-components, or any CSS-in-JS. Global tokens live as CSS variables in `src/app/globals.css`.
3. **Clean architecture: one responsibility per file.** Every 3D object, controller, hook, and UI piece lives in its own file. No monolithic components (soft limit ~150 lines per file; split if a file grows past that).
4. **No magic numbers in components.** Every tunable value (room size, player speed, jump, focus distance, lerp speeds, colors, light intensities) lives in `src/config/*.js` so the whole experience can be tweaked from one place.
5. **Data-driven.** Adding a project = adding one object in `src/data/projects.js`. No code changes elsewhere.
6. **Visual direction:** bright, minimal, architectural gallery. About 70% warm off-white walls, light polished concrete or light oak floor, soft daylight from a skylight. Accents: royal/deep blue (`#1E3A8A`-ish) and emerald (`#047857`-ish) for glows, UI highlights, and the focus state. **No dark/neon "gamer" look.**
7. **Strict stack:** Do not add dependencies beyond `next`, `react`, `react-dom`, `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, and `zustand` without explicit approval.

## Architecture & Performance Conventions
- **Client-only 3D:** `Experience` is loaded via `next/dynamic` with `{ ssr: false }` inside a `'use client'` boundary. The HUD is standard React DOM rendered outside `<Canvas>`.
- **Zustand subscriptions:** Components subscribe via granular selectors (`useGameStore((s) => s.focusedId)`). Inside `useFrame`, always read state via `useGameStore.getState()`, never via reactive subscription.
- **Single raycast & single active video:** `useFocusRaycast` performs one center-camera raycast against registered exhibit meshes on a throttled interval, updating `focusedId` only when changed. `useExhibitVideo` ensures at most one HTML5 video element plays globally and swaps to `VideoTexture` only after `canplay` fires.
- **Accessibility & SEO:** Project content is rendered in real semantic HTML (`ProjectsList`) accessible via "Classic view" and as a fallback when WebGL is unavailable. Respect `prefers-reduced-motion` across CSS transitions and Guided Tour camera cuts.

<!-- >>> AI_CONTEXT_MAP_RULE >>> -->
# 3dportfolio-main — Navigation & Context Rule

A lightweight, auto-updated map of this repository is maintained at `.context/PROJECT_MAP.md` (stack overview, API endpoints, frontend routes, data models, directory tree, and function signatures).

## Mandatory Workflow
1. **Read the map first:** Before running broad searches (`grep`, `find_by_name`, or listing directories) to locate files, endpoints, or symbols, read `.context/PROJECT_MAP.md`.
2. **Surgical file reads:** Use the map to identify the exact target files, then open ONLY those files. Do not read unrelated files.
3. **Trust disk over map:** `.context/PROJECT_MAP.md` refreshes automatically before commits (and in CI if enabled). If a file was modified during the current session, always trust the actual file on disk.
4. **Stay lean:** Do not regenerate full codebase dumps or commit secrets/credentials. Only update `.context/PROJECT_MAP.md` manually if major files/endpoints were added and no hook/CI ran.
<!-- <<< AI_CONTEXT_MAP_RULE <<< -->
```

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

### src/components/HUD/TourNavigator.jsx · signatures only
```jsx
'use client';

import { TOUR_STOPS } from '@/data/projects';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './TourNavigator.module.css';

export function TourNavigator({ isTouch }) { … }
```

### src/components/StartScreen/StartScreen.jsx · signatures only
```jsx
'use client';

import { useProgress } from '@react-three/drei';
import { ABOUT_EXHIBIT } from '@/data/projects';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';
import styles from './StartScreen.module.css';

export function StartScreen({ isTouch }) { … }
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
  cameraFov: 54,
  cameraNear: 0.15,
  cameraFar: 140,
  toneMappingExposure: 1.04,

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
    woodThickness: 0.016,
    woodTopY: 0.016,
    stoneThickness: 0.02,
    stoneTopY: 0.02,
    zelligeThickness: 0.006,
    zelligeTopY: 0.026,
    rugThickness: 0.018,
    rugBaseY: 0.016,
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
    wroughtIron: '#1d1c1e',
    darkBronze: '#25211e',
    brass: '#c9a152',
    zelligeEmerald: '#0a5c46',
    zelligeBlue: '#1e3a8a',
    terracotta: '#b85c3a',
    linenCurtain: '#f6f1e7',
    skylightGlass: '#e8f3ff',
    floor: '#e6dccb',
    floorInlay: '#c6a05c',
    baseboard: '#d6c8b2',
    deskBody: '#efe6d8',
    deskTop: '#5f3b22',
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

  lighting: {
    environmentIntensity: 0.54,
    ambientIntensity: 0.18,
    hemisphereIntensity: 0.68,
    directionalIntensity: 3.0,
    directionalPosition: [14, 18, 11],
    shadowMapSize: 2048,
    shadowCameraBounds: 15.5,
    shadowCameraNear: 2,
    shadowCameraFar: 46,
    shadowBias: -0.00045,
    shadowNormalBias: 0.032,
    salonLampIntensity: 1.85,
    deskLampIntensity: 1.65,
    chandelierIntensity: 2.0,
    exhibitSpotIdleIntensity: 0.55,
    exhibitSpotFocusedIntensity: 2.2,
    exhibitSpotAngle: 0.54,
    exhibitSpotPenumbra: 0.78,
    exhibitSpotDistance: 8.0,
    exhibitSpotOffsetUp: 1.95,
    exhibitSpotOffsetOut: 1.5,
  },

  postprocessing: {
    aoRadius: 1.35,
    aoIntensity: 2.35,
    aoDistanceFalloff: 0.9,
    bloomThreshold: 1.15,
    bloomIntensity: 0.24,
    vignetteOffset: 0.36,
    vignetteDarkness: 0.34,
  },
};
```

### src/data/projects.js
```js
import { SCENE_CONFIG } from '@/config/scene.config';

const { wallMounts, desk, colors } = SCENE_CONFIG;

export const PROJECTS = [
  {
    id: 'atelier-commerce',
    kind: 'project',
    title: 'Atelier Commerce',
    category: 'Full-Stack Platform',
    year: '2026',
    description:
      'Headless architectural furniture storefront with real-time spatial finish previews and sub-50ms edge checkout.',
    techStack: ['Next.js', 'Three.js', 'PostgreSQL', 'Stripe'],
    accentColor: colors.accentBlue,
    thumbnailUrl: null,
    videoUrl: '/videos/atelier-commerce.mp4',
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: 'https://github.com/elabdiouael/3dportfolio',
    position: [wallMounts.leftX, wallMounts.centerY, wallMounts.frontRowZ],
    rotation: wallMounts.leftRotation,
  },
  {
    id: 'meridian-spatial',
    kind: 'project',
    title: 'Meridian Analytics',
    category: 'Geospatial Engine',
    year: '2025',
    description:
      'Interactive urban mobility intelligence suite streaming millions of transit telemetry points at 60 fps.',
    techStack: ['React', 'WebGL', 'Node.js', 'ClickHouse'],
    accentColor: colors.accentEmerald,
    thumbnailUrl: null,
    videoUrl: '/videos/meridian-spatial.mp4',
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: 'https://github.com/elabdiouael',
    position: [wallMounts.leftX, wallMounts.centerY, wallMounts.backRowZ],
    rotation: wallMounts.leftRotation,
  },
  {
    id: 'pulse-ledger',
    kind: 'project',
    title: 'Pulse Treasury',
    category: 'Fintech Infrastructure',
    year: '2026',
    description:
      'Multi-currency treasury workstation featuring double-entry audit trails and automated liquidity forecasting.',
    techStack: ['Next.js', 'GraphQL', 'Redis', 'Docker'],
    accentColor: colors.accentEmerald,
    thumbnailUrl: null,
    videoUrl: '/videos/pulse-ledger.mp4',
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: 'https://github.com/elabdiouael',
    position: [wallMounts.rightX, wallMounts.centerY, wallMounts.frontRowZ],
    rotation: wallMounts.rightRotation,
  },
  {
    id: 'forma-design-os',
    kind: 'project',
    title: 'Forma Design OS',
    category: 'Developer Tooling',
    year: '2025',
    description:
      'Token-first design system compiler translating Figma variables into zero-runtime CSS Modules and accessibility audits.',
    techStack: ['JavaScript', 'CSS Modules', 'AST', 'CI/CD'],
    accentColor: colors.accentBlue,
    thumbnailUrl: null,
    videoUrl: null,
    liveUrl: 'https://github.com/elabdiouael',
    repoUrl: null,
    position: [wallMounts.rightX, wallMounts.centerY, wallMounts.backRowZ],
    rotation: wallMounts.rightRotation,
  },
];

export const ABOUT_EXHIBIT = {
  id: 'about-desk',
  kind: 'about',
  title: 'Ouael El Abdi',
  role: 'Full-Stack & Creative Web Engineer',
  category: 'Curator & Architect',
  year: 'Available for Select Work',
  description:
    'I build fast, tactile web applications and architectural interfaces where thoughtful engineering meets calm visual clarity.',
  techStack: ['Next.js', 'React Three Fiber', 'Node.js', 'PostgreSQL', 'System Design'],
  accentColor: colors.accentBlue,
  email: 'mailto:hello@elabdiouael.dev',
  emailLabel: 'hello@elabdiouael.dev',
  liveUrl: 'https://github.com/elabdiouael',
  githubUrl: 'https://github.com/elabdiouael',
  linkedinUrl: 'https://www.linkedin.com',
  position: [desk.position[0], desk.focusTargetY, desk.position[2]],
  rotation: desk.rotation,
};

export const TOUR_STOPS = [...PROJECTS, ABOUT_EXHIBIT];

export function getExhibitById(id) {
  if (!id) return null;
  if (id === ABOUT_EXHIBIT.id) return ABOUT_EXHIBIT;
  return PROJECTS.find((project) => project.id === id) || null;
}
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

export function getZelligePBR(repeatX = 4, repeatY = 1.5) { … }

export function getWoodPBR(repeatX = 4, repeatY = 8, dark = false) { … }

export function getTravertinePBR(repeatX = 5, repeatY = 5) { … }

export function getFabricPBR(repeatX = 10, repeatY = 10) { … }

export function getRugPBR() { … }

export function getKilimPBR() { … }

export function getStuccoFriezePBR(repeatX = 5, repeatY = 1) { … }
```

### src/lib/createPlaceholderTexture.js · signatures only
```js
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

export function createPlaceholderTexture(project) { … }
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

export function createCeramicVaseGeometry() { … }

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

### src/scene/Environment.jsx · signatures only
```jsx
'use client';

import { Environment as DreiEnvironment, Sky } from '@react-three/drei';
import { SCENE_CONFIG } from '@/config/scene.config';

export function Environment() { … }
```

### src/scene/Experience.jsx · signatures only
```jsx
'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useFocusRaycast } from '@/hooks/useFocusRaycast';
import { Environment } from '@/scene/Environment';
import { ExhibitsManager } from '@/scene/Exhibits/ExhibitsManager';
import { Lighting } from '@/scene/Lighting';
import { CameraController } from '@/scene/Player/CameraController';
import { Player } from '@/scene/Player/Player';
import { PostProcessing } from '@/scene/PostProcessing';
import { GalleryRoom } from '@/scene/Room/GalleryRoom';
import { VolumetricSunbeams } from '@/scene/VolumetricSunbeams';

function FocusRaycastRunner() { … }

function SnapSettleController() { … }

export default function Experience() { … }
```

### src/scene/Lighting.jsx · signatures only
```jsx
'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

export function Lighting() { … }
```

### src/scene/PostProcessing.jsx · signatures only
```jsx
'use client';

import {
  Bloom,
  EffectComposer,
  N8AO,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { SCENE_CONFIG } from '@/config/scene.config';

export function PostProcessing() { … }
```

### src/scene/VolumetricSunbeams.jsx · signatures only
```jsx
'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    // Soft vertical fade near both window origin and floor arrival
    float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
    // Edge-softening Fresnel so beam edges dissolve gently without harsh cone borders
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.75);
    float alpha = verticalFade * fresnel * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function VolumetricSunbeams() { … }
```

### src/scene/Exhibits/ExhibitSpotlight.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useGameStore } from '@/store/useGameStore';

export function ExhibitSpotlight({ projectId }) { … }
```

### src/scene/Exhibits/ExhibitsManager.jsx · signatures only
```jsx
'use client';

import { PROJECTS } from '@/data/projects';
import { ProjectFrame } from '@/scene/Exhibits/ProjectFrame';

export function ExhibitsManager() { … }
```

### src/scene/Exhibits/FrameBorder.jsx · signatures only
```jsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useGameStore } from '@/store/useGameStore';

const { frame, colors, materials } = SCENE_CONFIG;

const innerWidth = frame.canvasWidth + frame.matPadding * 2;
const innerHeight = frame.canvasHeight + frame.matPadding * 2;
const outerWidth = innerWidth + frame.borderThickness * 2;
const outerHeight = innerHeight + frame.borderThickness * 2;

const SHARED_TOP_BOTTOM_GEO = new THREE.BoxGeometry(
  outerWidth,
  frame.borderThickness,
  frame.borderDepth
);
const SHARED_SIDE_GEO = new THREE.BoxGeometry(
  frame.borderThickness,
  innerHeight,
  frame.borderDepth
);
const SHARED_MAT_GEO = new THREE.BoxGeometry(innerWidth, innerHeight, 0.02);
const SHARED_PLAQUE_GEO = new THREE.BoxGeometry(
  frame.plaqueWidth,
  frame.plaqueHeight,
  frame.plaqueDepth
);

const SHARED_MAT_MATERIAL = new THREE.MeshStandardMaterial({
  color: colors.frameMat,
  roughness: 0.92,
});
const SHARED_PLAQUE_MATERIAL = new THREE.MeshStandardMaterial({
  color: colors.plaque,
  roughness: 0.65,
});

export function FrameBorder({ projectId, accentColor }) { … }
```

### src/scene/Exhibits/FrameCanvas.jsx · signatures only
```jsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useExhibitVideo } from '@/hooks/useExhibitVideo';
import {
  registerExhibitMesh,
  unregisterExhibitMesh,
} from '@/hooks/useFocusRaycast';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';

const SHARED_CANVAS_GEO = new THREE.PlaneGeometry(
  SCENE_CONFIG.frame.canvasWidth,
  SCENE_CONFIG.frame.canvasHeight
);

export function FrameCanvas({ project, isFocused }) { … }
```

### src/scene/Exhibits/ProjectFrame.jsx · signatures only
```jsx
'use client';

import { useGameStore } from '@/store/useGameStore';
import { ExhibitSpotlight } from '@/scene/Exhibits/ExhibitSpotlight';
import { FrameBorder } from '@/scene/Exhibits/FrameBorder';
import { FrameCanvas } from '@/scene/Exhibits/FrameCanvas';

export function ProjectFrame({ project }) { … }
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

### src/scene/Player/Player.jsx · signatures only
```jsx
'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { PLAYER_CONFIG } from '@/config/player.config';
import { useKeyboardControls } from '@/hooks/useKeyboardControls';
import { useGameStore } from '@/store/useGameStore';

const WORLD_FORWARD = new THREE.Vector3(0, 0, -1);
const WORLD_RIGHT = new THREE.Vector3(1, 0, 0);

export function Player({ bodyRef }) { … }
```

### src/scene/Room/GalleryRoom.jsx · signatures only
```jsx
'use client';

import { Ceiling } from '@/scene/Room/Ceiling';
import { CenterDesk } from '@/scene/Room/CenterDesk';
import { Floor } from '@/scene/Room/Floor';
import { MoroccanSalon } from '@/scene/Room/MoroccanSalon';
import { RoomDecor } from '@/scene/Room/RoomDecor';
import { StaircaseAndMezzanine } from '@/scene/Room/StaircaseAndMezzanine';
import { Walls } from '@/scene/Room/Walls';
import { WindowsAndExterior } from '@/scene/Room/WindowsAndExterior';

export function GalleryRoom() { … }
```

### src/store/useGameStore.js · signatures only
```js
import { create } from 'zustand';
import { TOUR_STOPS } from '@/data/projects';
import { releaseGalleryPointerLock } from '@/lib/pointerLock';

export const useGameStore = create((set, get) => ( … ));
```
## Not included
- omitted (budget): 19 files — see `[omitted]` in Structure
