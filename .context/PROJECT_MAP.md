# Project: Elabdiouail
_llm_extractor v3.0 · 2026-12-24 15:41 · 34 files · ~14,405 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget); `***` = redacted secret.

## Overview
**Stack:** Next.js 16, React 19, Three.js, R3F, Zustand, GSAP
**Files:** js 328, jsx 252, css 87, md 6, py 5, json 4, yaml 3
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`next build` | build:pages=`NEXT_OUTPUT=export NEXT_PUBLIC_BASE_PATH=${NEXT_PUBLIC_BASE_PATH:-/Elabdiouail} next build` | start=`next start` | lint=`eslint` | fetch-assets=`node scripts/fetch-museum-assets.mjs` | assets:boot=`node scripts/build-boot-assets.mjs` | bake:probes=`node scripts/bake-probes.mjs` | bake:lightmaps=`node scripts/run-lightmap-bake.mjs` | export:shell=`node scripts/export-museum-shell.mjs` · deps: @react-three/drei@10.7.9, @react-three/fiber@9.8.2, gsap@3.15.1, lenis@1.3.30, next@16.5.1, react@19.3.1, react-dom@19.3.1, three@0.187.0, zustand@5.1.0 · devDeps: eslint, eslint-config-next

### Front routes
- pages: `/`
- api: `/og.png [GET]`

## Structure
```
Elabdiouail/
  .github/workflows/ (3 files omitted)
  public/ (5 files omitted)
  scripts/ (16 files omitted)
  src/
    app/
      api/
        contact/
          route.server.js [sig]
        robot/
          route.server.js [sig]
      og.png/ (1 files omitted)
      layout.jsx
      page.jsx [sig]
      globals.css [omitted]
      manifest.js [omitted]
      page.module.css [omitted]
    baking/ (9 files omitted)
    config/
      robot.config.js
      scene.config.js
      server.config.js
      site.config.js
      touch.config.js
      visitor.config.js
      zellige.config.js
      … +19 files omitted
    data/
      robot/
        knowledge/
          index.js
          … +7 files omitted
        services.js
        … +8 files omitted
      ui/
        index.js
        ary.js [omitted]
        en.js [omitted]
        fr.js [omitted]
      … +9 files omitted
    hooks/ (11 files omitted)
    lib/
      audio/ (5 files omitted)
      robot/
        brain/
          index.js [sig]
          … +8 files omitted
        … +15 files omitted
      server/
        guard.js [sig]
        claude.js [omitted]
        mailer.js [omitted]
        robotPrompt.js [omitted]
      … +27 files omitted
    portfolio2d/
      components/
        animation/ (8 files omitted)
        background/ (13 files omitted)
        brand/ (6 files omitted)
        button/ (5 files omitted)
        card/ (6 files omitted)
        chart/ (6 files omitted)
        demo/ (15 files omitted)
        faq/ (2 files omitted)
        feedback/ (4 files omitted)
        form/ (2 files omitted)
        hud/ (6 files omitted)
        modal/ (2 files omitted)
        model3d/
          controls/
            ColorSwatches.jsx [sig]
            ModelPicker.jsx [sig]
            RangeControl.jsx [sig]
            ToggleControl.jsx [sig]
            controls.module.css [omitted]
          models/
            EngineeringCore.jsx [sig]
            GlbModel.jsx [sig]
            ZelligeMedallion.jsx [sig]
          LabCanvas.jsx [sig]
          ModelLab.jsx [sig]
          useLabMaterial.js [sig]
          LabCanvas.module.css [omitted]
          ModelLab.module.css [omitted]
        navigation/ (3 files omitted)
        preview/ (4 files omitted)
        table/ (2 files omitted)
      hooks/ (8 files omitted)
      motion/ (3 files omitted)
      sections/ (16 files omitted)
      utils/ (1 files omitted)
      Portfolio2D.jsx [omitted]
      Portfolio2D.module.css [omitted]
      context.js [omitted]
    scene/
      Player/
        CameraController.jsx [sig]
        … +8 files omitted
      architecture/ (23 files omitted)
      assets/ (6 files omitted)
      atmosphere/ (7 files omitted)
      audio/ (1 files omitted)
      cinema/ (21 files omitted)
      core/
        ContextGuard.jsx [sig]
        SnapController.jsx [sig]
        … +12 files omitted
      decor/
        lantern/ (3 files omitted)
        tea/
          TeaService.jsx [sig]
          steamMaterial.js [omitted]
          teaGeometry.js [omitted]
          teaPouring.js [omitted]
        zellige/ (4 files omitted)
        … +5 files omitted
      exhibits/ (26 files omitted)
      exterior/ (15 files omitted)
      furniture/ (11 files omitted)
      interactions/ (3 files omitted)
      lighting/ (27 files omitted)
      materials/ (11 files omitted)
      physics/ (3 files omitted)
      postprocessing/ (13 files omitted)
      robot/ (14 files omitted)
      visibility/ (5 files omitted)
      AtmosphereLayer.jsx [omitted]
      Environment.jsx [omitted]
      Experience.jsx [omitted]
      MuseumScene.jsx [omitted]
    store/ (13 files omitted)
    ui/
      Fallback/ (6 files omitted)
      HUD/ (37 files omitted)
      Inspect/ (13 files omitted)
      Loading/ (10 files omitted)
      Robot/
        ServiceDrawing.jsx [sig]
        ServicePicker.jsx [sig]
        … +41 files omitted
      StartScreen/ (7 files omitted)
      Touch/ (12 files omitted)
      MuseumStage.jsx [omitted]
      MuseumStage.module.css [omitted]
    utils/
      normalizeAndGroundModel.js [sig]
      … +8 files omitted
  README.md
  … +7 files omitted
```

## Files

### README.md
````md
# Interactive Tech & Engineering Museum — 3D CV & Portfolio

A walkable, photoreal contemporary museum built with **Next.js App Router**, **React Three Fiber**, **Zustand** and **pure CSS Modules**. Visitors cross a sunlit travertine atrium, read the CV and career timeline in Wing A, watch project demos on museum-grade video walls in Wing B, and rest in a courtyard lounge behind floor-to-ceiling glazing.

**Personalize it in 2 minutes:** see [`PORTFOLIO_SETUP.md`](./PORTFOLIO_SETUP.md) (drop `cv.pdf` and your MP4s, edit `src/data/cv.js` and `src/data/exhibits.js`).

## Floorplan (compact boutique scale, real meters, 1.65 m eye height)

24 × 15 m footprint; wings 8 m wide with 3.8 m ceilings, atrium 4.4 m, cinema auditorium 5.2 m.

| Zone | Contents |
|---|---|
| Atrium | Recessed skylight with sunbeams and dust motes, reception desk with warm LED toe-kick, backlit oak-slat feature wall, sculpture plinths |
| Wing A — About & Career (white plaster, oak herringbone) | A slot of skylight grazing the career wall, CV header and career plaques as floating frames, skills monolith, reading nook (two armchairs, woven rug, travertine side table, 2700 K lamp) |
| Wing B, foyer (ink plaster, oak slats, blue carpet) | Project screens under a luminous ceiling, a real 8 mm projector and film camera on plinths, programme board |
| Wing B, auditorium | 6.4 m screen, stepped rows of velvet recliners you can sit in, fabric panels with LED seams, star ceiling, curtains, projection booth with a dusty beam; the film on screen lights the room |
| Lounge | Oak-slat soffit with LED reveal, chairs on a rug, glazing onto a zen courtyard |
| Courtyard (5 m deep) | Raked basalt gravel, stepping stones, dark rippling water strip, cedar slat screen, swaying instanced bamboo and ferns, warm uplights |

Three **automatic double sliding glass doors** (fluted tinted glass, bronze pulls, overhead track, sensor LED) join the atrium to the wings and the lounge. They open within 2.8 m (3.2 m when looking at them), glide in 0.65 s, close past 3.8 m, and their leaves are kinematic colliders.

## Controls

`WASD` move · `Shift` sprint · mouse look · `E` / click inspect · `T` guided tour (`←/→`) · `N` museum map · `F` FPS & draw calls · `M` ambient sound · `B` frees the mouse (point and click without turning the view, `B` again to look around) · `Esc` menu (Ultra / High / Performance / Lite presets). Without pointer lock, drag to look.

**Phones and tablets:** the museum runs full screen in landscape (it asks for a turn first): left thumb on the joystick (push further to run), right thumb to look, tap an exhibit to open it, and one button for whatever is in view. The view turns the way the finger goes; *Look speed* is in the menu. Tunables: `src/config/touch.config.js`.

**Focus mode on phones:** turning the phone sideways gives the museum the whole screen; the *Exit* button gives the browser back. Android and iPad use the Fullscreen API. iPhone has none for web pages, so one swipe up tucks Safari's bars away (`FocusGate`, `SwipeUpPage`), and *Share → Add to Home Screen* opens the museum as an app with no bars at all (`src/app/manifest.js`).

**Small details:** the mint tea that pours itself when you take a lounge chair, the star lanterns of the reading corner, the zellige fountain in the courtyard pool (`src/scene/exterior/fountain`) and the butterflies above it are tuned in `src/config/details.config.js`.

**Museum map:** a live mini-map (bottom right) shows where you stand and where you look. `N` (or *Museum Map* in the pause menu) opens the full plan: click any exhibit pin to stand in front of it, or jump straight to a room. Tunables live in `src/config/minimap.config.js`.

**Three languages:** the entrance asks for Darija, French or English, and the whole museum interface follows (`src/data/ui`, also in the `Esc` menu). The project texts stay in the language they are written in.

**Zelli welcomes and leads:** at the door the robot asks where to go: order a website, see the museum and the career, or see the projects. Then it flies ahead, waits, and calls you when you stay behind. `H` takes its hand (it walks you there), `J` skips the walk, `G` goes on to the next stop, `X` lets you walk alone. "Take me to..." in the conversation does the same. The routes are in `src/data/robot/routes.js`, what it says at each stop in `stops.js`. With the sound on it also speaks, with a voice of the visitor's own device.

**Zelli, the robot companion:** `R` talks to the robot that follows you: questions in four languages, buttons that act (tour, map, light, CV, a room), website orders, and a letter it delivers by email. Optional server keys are described in `PORTFOLIO_SETUP.md` §9.

**The floor mosaic:** the atrium's zellige medallion ripples under each footstep, and one of its stars turns gold for every stop of the visit (`src/scene/decor/zellige`, `src/config/zellige.config.js`).

**2D portfolio:** the zellige tile swarm morphs per section; at *Contact* it spells a word (`stage.formations.word.text` in `src/config/portfolio2d.config.js`, default `SALAM`).

## Rendering & performance design

- **Fast start:** every device opens the museum from small copies of the assets (`public/assets/boot`, about 4 MB); High and Ultra swap in the full textures after entering. Shaders, uploads and room reflections are prepared in short slices behind the loading page, whose zellige wall is laid by the real progress.
- **Weak machines:** computers and strong phones open on *High*, each with a pixel budget that fits its graphics card; *Ultra* is offered on computers only (`src/lib/deviceProfile.js`, `startScale` in `quality.config.js`); only very old machines start on *Lite*. *Lite* has no post-processing, one-lobe materials and ready-made room reflections. A crash, a lost GPU or a failed download restarts once on Lite, then opens the 2D site with an explanation (`src/lib/recovery.js`).
- **One shadow caster:** the sun (2048² PCF, tight frustum), rendered for 3 frames after load or a preset change, then frozen (`shadowMap.autoUpdate = false`).
- **Light is baked, not computed:** with the shipped lightmaps every fixture is path traced offline; at runtime there are no point, spot or area lights and no AO pass on High/Performance. Sculptures get their track spot evaluated in their own shader only. The *Real-Time* lighting mode keeps the old light set as a fallback.
- **Reflections:** one cube capture per room (`scene/lighting/roomProbes.js`), taken once while loading (Lite loads them from `assets/boot/probes`); polished floors box-project the probe of their own room, so they mirror it without a second render.
- **Dynamic resolution:** when frames take too long only the museum is drawn smaller, then enlarged along its edges to the full, sharp canvas (`EnlargePass`); it climbs back when there is headroom (`AutoQuality`, tunables in `quality.config.js`).
- **Room culling:** the auditorium and other rooms are skipped when no doorway shows them.
- **No transmission:** glass is a transparent clearcoat material, so the scene is never rendered twice.
- **Instancing & merging:** walls are merged per finish and ceilings into 2 meshes; slats, mullions, track rails/heads, coves, wall-washes, door parts, bamboo and contact shadows are one `InstancedMesh` each. Static meshes freeze their matrices.
- **Triangle budget:** heavy scans are decimated (`simplify` in the fetch script); the courtyard is ~2k triangles; foliage never casts shadows.
- **Video proximity culling:** at most 2 screens (1 on Performance) decode at once — only those within 11 m and in front of the camera; others pause. Missing MP4s show a title card drawn once, animated by the screen shader (no canvas uploads).
- **Light pipeline:** written for this museum (`src/scene/postprocessing`): the scene in HDR with 4 samples per edge pixel → contact shade → bloom (threshold 1.15) → one *develop* pass (AgX tone mapping, white balance, S-curve, saturation, vignette, grain) → enlarge when needed. No effect library.
- **Collisions:** the visitor is a capsule against boxes (`src/scene/physics`), a few kilobytes instead of a physics engine.
- **Global illumination, two modes:** a zero-extra-pass *Architectural GI* shader (`materials/architecturalGI.js`) darkens wall-floor / wall-ceiling crevices and room corners and tints the lower walls with warm floor bounce. `npm run bake:lightmaps` bakes Blender Cycles multi-bounce lightmaps (`src/baking`, `scripts/bake_lightmaps.py`); two layers per group (fixtures, and daylight or cinema screen) that the site tints live. When `public/assets/baked/bake-manifest.json` matches the shell version, the runtime attaches the lightmap UVs and both layers to the procedural meshes, dims the real-time fills and skips the contact shade on High/Performance. See `PORTFOLIO_SETUP.md` §5.
- **Presets:** every preset has a pixel budget for the canvas and one for the museum (`maxPixels`, `scenePixels`), with its own values on touch screens; contact shade with 10 samples on Ultra, only without lightmaps on High, off on Performance; bloom and grain off on Performance.

## Sharing & CI

- Open Graph and Twitter cards are generated at build time (`src/app/og.png/route.js`, `src/lib/shareCard.js`, palette in `src/config/og.config.js`). Set `NEXT_PUBLIC_SITE_URL` in production so their URLs are absolute (Vercel's production domain is picked up automatically).
- `.github/workflows/ci.yml` runs `npm run lint` and `npm run build` on every push and pull request.
- Textures are re-encoded JPEGs (4:4:4 for normal / ARM maps) and the HDRI is 1k (environment lighting only, never shown as a background), keeping `public/` around 15 MB.

## Code map

`src/baking` (lightmap registry, exporter, runtime), `src/scene/{architecture,architecture/doors,materials,lighting,exhibits,furniture,exterior,atmosphere,postprocessing,assets,core,Player}`, data in `src/data`, UI in `src/ui`, every tunable in `src/config`. Real CC0 assets from Poly Haven live in `public/assets` (`npm run fetch-assets` re-downloads them via `scripts/fetch-museum-assets.mjs`).

## Development

```bash
npm install
npm run dev
```

GitHub Pages (static export under `/<repo>/`, deployed by `.github/workflows/pages.yml`; set *Settings → Pages → Source* to **GitHub Actions**):

```bash
npm run build:pages   # → out/
```

Production verification:

```bash
npm run lint
npm run build
```
````

### src/app/layout.jsx
```jsx
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { OG_CONFIG } from '@/config/og.config';
import { SITE_URL, publicUrl } from '@/config/site.config';
import { shareCardAlt } from '@/lib/shareCard';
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

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

const shareImages = [{ url: publicUrl('/og.png'), ...OG_CONFIG.size, alt: shareCardAlt }];

export const metadata = {
  metadataBase: new URL(SITE_URL),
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
  appleWebApp: { capable: true, title: 'Museum', statusBarStyle: 'default' },
  openGraph: {
    title: `${PROFILE.name} — Interactive Engineering Museum`,
    description:
      'Step inside a sunlit travertine-and-concrete museum where engineering projects play on museum-grade video walls.',
    type: 'website',
    locale: 'en_US',
    images: shareImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} — Interactive Engineering Museum`,
    description:
      'Explorable first-person 3D portfolio built with Next.js App Router and React Three Fiber.',
    images: shareImages,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f1ea',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### src/app/page.jsx · signatures only
```jsx
'use client';

import dynamic from 'next/dynamic';
import { MuseumStage } from '@/ui/MuseumStage';
import { ProjectsList } from '@/ui/Fallback/ProjectsList';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { useModeRouting } from '@/portfolio2d/hooks/useModeRouting';
import { useGameStore } from '@/store/useGameStore';
import styles from './page.module.css';

const Portfolio2D = dynamic(() => import('@/portfolio2d/Portfolio2D'), { ssr: false });

export default function GalleryPage() { … }
```

### src/app/api/contact/route.server.js · signatures only
```js
import { ROBOT } from '@/config/robot.config';
import { DEADLINES, getService } from '@/data/robot/services';
import { composeLetter, letterErrors } from '@/lib/robot/letter';
import { overLimit, readJson, refuse, sameOrigin } from '@/lib/server/guard';
import { mailToOwner } from '@/lib/server/mailer';

export const maxDuration = 20;

const text = (value, max) => ( … );

function clean(data) { … }

export async function POST(request) { … }
```

### src/app/api/robot/route.server.js · signatures only
```js
import { ROBOT } from '@/config/robot.config';
import { askClaude } from '@/lib/server/claude';
import { overLimit, readJson, refuse, sameOrigin } from '@/lib/server/guard';

export const maxDuration = 30;

const SPOKEN = { en: 'English', fr: 'French', ary: 'Moroccan Darija in Latin letters', ar: 'Arabic' };

function toTurns(messages, place, language) { … }

export async function POST(request) { … }
```

### src/config/robot.config.js
```js
export const ROBOT = {
  id: 'robot',
  keys: { talk: ['KeyR'] },
  layer: 1,
  scale: 1.12,

  hover: { height: 0.42, bob: 0.018, bobSpeed: 1.7, talkLift: 0.16, liftLambda: 4, overFurniture: 0.12 },

  follow: {
    clearance: 0.3,
    spots: [[-0.42, 2.5], [0.42, 2.5], [-0.5, 1.9], [0.5, 1.9], [-0.7, 1.45], [0.7, 1.45], [1.45, 1.4], [-1.45, 1.4], [2.3, 1.3], [-2.3, 1.3], [3.14, 1.4]],
    talkSpots: [[0, 1.55], [0.4, 1.55], [-0.4, 1.55], [0, 1.2], [0.8, 1.4], [-0.8, 1.4], [1.3, 1.3], [-1.3, 1.3]],
    leash: 0.7,
    lostSeconds: 2.6,
    lostAngle: 1.05,
    personalSpace: 0.8,
    maxSpeed: 7.2,
    gain: 2.8,
    accelLambda: 5.5,
    turnLambda: 6,
    travelSpeed: 1.6,
    trailStep: 0.35,
    jump: 2.5,
    trailLength: 80,
    maxStep: 0.04,
    maxFrame: 0.35,
    blinkDistance: 7.5,
    blinkSeconds: 0.28,
  },

  guide: {
    keys: { hand: ['KeyH'], jump: ['KeyJ'], next: ['KeyG'], stop: ['KeyX'] },
    clearance: 0.46,
    cell: 0.2,
    ahead: 2.6,
    speed: 4.6,
    arrive: 1.1,
    stand: { shares: [0.66, 0.5, 0.3, 0], angle: 0.68, side: [0.95, 1.25] },
    glanceSeconds: 2.2,
    nudgeAfter: 3.5,
    nudgeEvery: 9,
    stray: 2.2,
    strayFor: 1.2,
    blinkDistance: 14,
    hand: { speed: 2.5, aim: 1.1, slowFrom: 1.6, turnLambda: 1.9, faceLambda: 2.4, lookFreeSeconds: 1.6, stuckSeconds: 3 },
    obeyMs: 2300,
    trail: { every: 0.62, reach: 7.5, max: 14, size: 0.1, lift: 0.014, growSeconds: 0.45, colors: ['#c79a58', '#047857'], pulse: 0.16 },
  },

  lean: { perSpeed: 0.055, max: 0.3, bank: 0.12, lambda: 6 },
  head: { yawMax: 0.95, pitchMax: 0.55, lambda: 7, glanceEvery: [4, 9], glanceSeconds: 1.1, glanceYaw: 0.6 },
  blink: { every: [2.2, 5.5], seconds: 0.14 },
  tassel: { stiffness: 46, damping: 4.2, drive: 0.5, max: 0.9 },

  hands: {
    lambda: 9,
    rest: [0.29, 0.2, 0.05],
    raised: [0.36, 0.62, 0.08],
    chin: [0.1, 0.5, 0.25],
    open: [0.33, 0.3, 0.17],
    offer: [0.135, 0.34, 0.36],
    throwing: [0.2, 0.72, 0.3],
    beckon: [0.27, 0.52, 0.32],
    beckonSpeed: 6.5,
    show: [0.42, 0.5, 0.16],
    sway: 0.018,
    waveAngle: 0.45,
    waveSpeed: 9,
  },

  paper: { size: [0.21, 0.297], position: [0, 0.4, 0.37], tilt: -0.35, canvas: [420, 594], flightSeconds: 1.9, flightRise: 1.5, flightReach: 3.2 },

  body: {
    head: { y: 0.71, radius: 0.185, scale: [1.12, 0.94, 1] },
    visor: { phi: 1.95, theta: 1.02, center: 1.62, proud: 1.018 },
    fez: { top: 0.08, bottom: 0.106, height: 0.108, y: 0.196, tilt: 0.13, tasselTurn: -0.75, tasselLean: 0.27 },
    profile: [[0.0, 0.0], [0.1, 0.006], [0.168, 0.06], [0.2, 0.15], [0.205, 0.235], [0.186, 0.33], [0.142, 0.41], [0.088, 0.455], [0.07, 0.48]],
    collar: { radius: 0.09, tube: 0.011, y: 0.458 },
    band: { y: [0.165, 0.25], proud: 0.004, canvas: [1536, 128], tiles: 12 },
    star: { radius: 0.036, y: 0.335, z: 0.183, depth: 0.008, tilt: -0.3 },
  },

  colors: {
    ceramic: '#f1ebdf',
    brass: '#c79a58',
    felt: '#6e101c',
    tassel: '#b98a45',
    visor: '#06080c',
    eyes: '#8cf0c6',
    glow: '#0f9d74',
    zellige: ['#1e3a8a', '#047857', '#c79a58', '#f1ebdf'],
    paper: '#faf5e8',
    ink: '#1e3a8a',
  },
  light: {
    offset: [0.7, 1.5, 1.1],
    color: '#fff1dc',
    intensity: 2.6,
    zones: { wingB: 0.5, auditorium: 0.3 },
    lambda: 2.5,
    eyes: 1.6,
    glow: 1,
  },
  shadow: { radius: 0.34, opacity: 0.5, glowOpacity: 0.28, y: 0.016, textureSize: 128 },

  gaze: { lambda: 3.4, panelYaw: 0.27, sheetPitch: -0.14, headAim: 0.92, welcomePitch: -0.17 },
  welcome: { delayMs: 1500, wordMs: 70 },

  bubble: { seconds: 6.5, greetDelay: 1800, waveSeconds: 3.4, margin: 16 },
  talk: { perCharacterMs: 32, maxMs: 7000, minThinkMs: 550 },
  voice: {
    pitch: 1.35,
    rate: { en: 1, fr: 1.02, ary: 0.96, ar: 0.95 },
    maxCharacters: 260,
    babble: { gain: 0.045, base: 300, spread: 190, syllableSeconds: 0.085, maxSyllables: 34 },
  },
  sound: { gain: 0.05, notes: [523.25, 659.25, 783.99, 1046.5], noteSeconds: 0.085 },

  api: {
    ask: '/api/robot',
    send: '/api/contact',
    timeoutMs: 28000,
    maxTurns: 12,
    maxQuestion: 600,
  },
  letter: { nameMax: 80, emailMax: 160, messageMax: 3000 },
};
```

### src/config/scene.config.js
```js
export const SCENE_CONFIG = {
  cameraFov: 52,
  cameraNear: 0.08,
  cameraFar: 260,

  textureSharpness: -0.4,

  fog: { color: '#efe2cf', density: 0.006 },

  albedoCap: '#e2e0da',

  colors: {
    plaster: '#e4ded3',
    concrete: '#cbbfab',
    charcoal: '#2c2d31',
    floorStone: '#d3c5ab',
    parquet: '#a88058',
    oak: '#b98352',
    leather: '#3b2b21',
    steel: '#1d1f23',
    frame: '#8a7458',
    reveal: '#0c0b0a',
    ceiling: '#e2ddd4',
    ceilingDark: '#1d1d20',
    accentBlue: '#1E3A8A',
    accentEmerald: '#047857',
    trunk: '#5b4b3d',
  },

  anisotropy: { color: 8, detail: 3, lightmap: 2 },

  renderOrder: { depth: -10, shell: 10 },

  materials: {
    floor: { tile: 3.2, roughness: 0.3, roughnessRange: [0.16, 0.3], jointRoughness: 0.8, normalScale: 0.12, envMapIntensity: 0.95, joint: [1.2, 1.2], jointWidth: 0.0025, jointDarken: 0.72, tileVariation: 0.035 },
    parquet: { tile: 2.4, roughness: 0.62, normalScale: 0.55 },
    plaster: { tile: 2.6, roughness: 0.94, normalScale: 0.12, aoMapIntensity: 0.12 },
    concrete: { tile: 3.2, roughness: 0.86, normalScale: 0.5 },
    charcoal: { tile: 2.2, roughness: 0.9, normalScale: 0.3, aoMapIntensity: 0.45, envMapIntensity: 0.4 },
    carpet: { tile: 0.42, useAlbedo: false, roughness: 1, normalScale: 1.5, envMapIntensity: 0.15 },
    acoustic: { tile: 0.7, roughness: 1, normalScale: 0.8, envMapIntensity: 0.15 },
    velvet: { tile: 0.6, roughness: 0.85, normalScale: 0.6, sheen: 0.6, sheenRoughness: 0.4, envMapIntensity: 0.2 },
    timber: { tile: 1.4, roughness: 0.5, normalScale: 0.4, envMapIntensity: 0.5 },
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
    slats: { w: 3.4, h: 3.24, slat: 0.045, gap: 0.035, depth: 0.04, standoff: 0.015 },
    canvas: { width: 1280, height: 720, anisotropy: 8 },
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
    samples: 4,
    aoRadius: 0.45,
    aoMaxReach: 0.14,
    aoIntensity: 1.5,
    aoBias: 0.06,
    brightestLight: 4000,
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.26,
    bloomRadius: 0.6,
    bloomLevels: 5,
    contrast: 0.3,
    saturation: 1.08,
    whiteBalance: [0.965, 1.0, 1.05],
    grain: 0.014,
    enlargeSharpen: 0.35,
    vignetteOffset: 0.32,
    vignetteDarkness: 0.42,
  },
};
```

### src/config/server.config.js
```js
export const SERVER = {
  claude: {
    url: 'https://api.anthropic.com/v1/messages',
    version: '2023-06-01',
    model: 'claude-opus-5-6',
    effort: 'low',
    maxTokens: 1600,
    timeoutMs: 25000,
    fallbackBeta: 'server-side-fallback-2026-07-01',
  },
  mail: {
    url: 'https://api.resend.com/emails',
    from: 'Zelli at the museum <onboarding@resend.dev>',
    timeoutMs: 12000,
  },
  maxBodyBytes: 24000,
  limits: {
    ask: { perVisitor: 12, windowMs: 60_000, perDay: 400 },
    contact: { perVisitor: 4, windowMs: 600_000, perDay: 60 },
  },
};
```

### src/config/site.config.js
```js
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const publicUrl = (path) => `${BASE_PATH}${path}`;
```

### src/config/touch.config.js
```js
export const TOUCH_CONFIG = {
  joystick: {
    radius: 54,
    deadZone: 0.12,
    curve: 1.35,
    sprintFrom: 0.97,
  },
  moveZone: 0.42,
  look: { x: 0.0027, y: 0.0021 },
  lookSpeeds: { slow: 0.6, normal: 1, fast: 1.7 },
  tap: { ms: 260, move: 10 },
  focus: {
    fullShare: 0.86,
    swipe: 80, giveUpMs: 1100,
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
    forwardOffset: { sofa: 0.08, armChair: 0.05, loungeChair: 0.1, recliner: 0.06 },
    exitDistance: 0.95,
    slots: ['sofa', 'armChair', 'loungeChair'],
    zoneContext: { auditorium: 'cinema', lounge: 'courtyard' },
    breathing: { amplitude: 0.0035, period: 4.8 },
  },

  cinemaMood: { dim: 0.35, lambda: 2.2 },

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

### src/config/zellige.config.js
```js
export const ZELLIGE = {
  fill: 0.95,

  wall: {
    colors: { grout: '#ece5d8', ivory: '#fbf8f1', chalk: '#f3ede1', sky: '#c3d1ea', blue: '#92a8d8', sage: '#c2dccf', emerald: '#93c5b0', brass: '#e5cf9f' },
    rings: ['brass', 'chalk', 'sky', 'chalk', 'sage', 'chalk', 'blue', 'chalk', 'brass', 'chalk', 'emerald', 'chalk'],
    columns: 17, minCell: 52, maxCell: 92,
    maxPixelRatio: 1.5,
    shades: 3, shadeSpread: 0.05,
    engraving: 'rgba(120, 98, 62, 0.14)',
    settleSeconds: 0.32, followRate: 3.2,
    robotRate: 7,
    openMs: 1150,
  },

  floor: {
    zone: 'atrium', host: 'shell_floor_atrium',
    center: [0, 5.75], radius: 1.45, cell: 0.2,
    bed: 0.002, height: 0.005, rim: 0.02, rimSegments: 64,
    colors: { grout: '#d2c6ae', ivory: '#f7efdf', chalk: '#ebe0cb', sky: '#a9bfe0', blue: '#5a78bd', sage: '#a9cbb9', brass: '#cfa765', unglazed: '#d0c0a2' },
    rings: ['brass', 'chalk', 'blue', 'chalk', 'sky', 'chalk', 'sage', 'chalk'],
    shadeSpread: 0.1, roughness: 0.24, envMapIntensity: 1,
    gold: { color: '#f2bd55', roughness: 0.22, metalness: 0.55 },
    journeyRing: 5.6,
    ripple: {
      slots: 4, speed: 1.5, width: 0.17, decay: 1.5, tilt: 7,
      step: 0.007, star: 0.02, finale: 0.05,
      finaleWaves: 4, finaleGap: 0.55,
      goldSeconds: 1.2,
    },
  },
};
```

### src/data/robot/services.js
```js
export const SERVICES = [
  {
    id: 'simple',
    title: 'Simple site',
    line: 'A few fast, beautiful pages that say who you are.',
    goodFor: 'Portfolio, restaurant, clinic, event',
    features: ['Home, about & contact pages', 'Photo gallery', 'Map & opening hours', 'Two or three languages'],
    fr: { title: 'Site simple', line: 'Quelques belles pages rapides qui disent qui vous êtes.', goodFor: 'Portfolio, restaurant, cabinet, événement', features: ['Pages accueil, à propos et contact', 'Galerie photo', 'Plan et horaires', 'Deux ou trois langues'] },
    ary: { title: 'Site simple', line: 'Chi safa7at zwinin w zerbanin kaygoulo chkoun nta.', goodFor: 'Portfolio, restaurant, cabinet, événement', features: ['Safa7at: accueil, à propos, contact', 'Galerie dyal tsawer', 'Map w l we9t dyal l khedma', 'Jouj wla tlata dyal loughat'] },
    keywords: ['simple', 'vitrine', 'landing', 'portfolio', 'statique', 'static', 'one page', 'blog', 'تعريفي'],
  },
  {
    id: 'dynamic',
    title: 'Dynamic site',
    line: 'Pages you update yourself, with accounts and data behind them.',
    goodFor: 'Booking, courses, news, communities',
    features: ['Admin area to edit content', 'User accounts', 'Bookings & calendar', 'Search & filters', 'Email notifications'],
    fr: { title: 'Site dynamique', line: 'Des pages que vous modifiez vous-même, avec des comptes et des données.', goodFor: 'Réservations, cours, actualités, communautés', features: ['Espace admin pour modifier le contenu', 'Comptes utilisateurs', 'Réservations et calendrier', 'Recherche et filtres', 'Notifications par email'] },
    ary: { title: 'Site dynamique', line: 'Safa7at katbeddelhom b yeddek, b les comptes w data.', goodFor: 'Réservations, dourous, akhbar, communautés', features: ['Espace admin bach tbeddel l contenu', 'Les comptes dyal nass', 'Réservations w calendrier', 'Recherche w filtres', 'Notifications b email'] },
    keywords: ['dynamic', 'dynamique', 'dinamique', 'booking', 'reservation', 'admin', 'cms', 'ديناميكي'],
  },
  {
    id: 'ecommerce',
    title: 'Online shop',
    line: 'Products, cart, payment and orders in one place.',
    goodFor: 'Brands, craftspeople, local stores',
    features: ['Product catalogue & stock', 'Online payment', 'Cash on delivery', 'Delivery tracking', 'Discount codes'],
    fr: { title: 'Boutique en ligne', line: 'Produits, panier, paiement et commandes au même endroit.', goodFor: 'Marques, artisans, commerces', features: ['Catalogue et stock', 'Paiement en ligne', 'Paiement à la livraison', 'Suivi de livraison', 'Codes promo'] },
    ary: { title: '7anout online', line: 'Sel3a, panier, khlass w les commandes f blassa we7da.', goodFor: 'Marques, sna3iya, 7wanet', features: ['Catalogue w stock', 'Khlass online', 'Khlass 3nd livraison', 'Suivi dyal livraison', 'Codes promo'] },
    keywords: ['ecommerce', 'e commerce', 'ecomme', 'ecom', 'shop', 'store', 'boutique', 'hanout', '7anout', 'sell', 'vendre', 'nbi3', 'en ligne', 'online', 'متجر'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise platform',
    line: 'Internal tools that carry real workflows and heavy data.',
    goodFor: 'Billing, quality, production, reporting',
    features: ['Roles & permissions', 'Dashboards & reports', 'Excel / CSV imports', 'Connection to existing systems', 'Automated billing'],
    fr: { title: 'Plateforme entreprise', line: 'Des outils internes pour de vrais processus et beaucoup de données.', goodFor: 'Facturation, qualité, production, reporting', features: ['Rôles et permissions', 'Tableaux de bord et rapports', 'Imports Excel / CSV', 'Connexion aux systèmes existants', 'Facturation automatique'] },
    ary: { title: 'Plateforme l entreprise', line: 'Des outils l dakhel dyal charika, l khedma t9ila w data bezaf.', goodFor: 'Facturation, qualité, production, reporting', features: ['Rôles w permissions', 'Dashboards w rapports', 'Imports Excel / CSV', 'Rabt m3a les systèmes li kaynin', 'Facturation automatique'] },
    keywords: ['enterprise', 'entreprise', 'erp', 'crm', 'platform', 'plateforme', 'dashboard', 'intranet', 'charika', 'شركة'],
  },
];

export const getService = (id) => SERVICES.find((s) => s.id === id) || null;

export const DEADLINES = ['No rush', 'Within 3 months', 'This month', 'As soon as possible'];
const DEADLINE_WORDS = {
  fr: ['Pas pressé', 'Dans les 3 mois', 'Ce mois-ci', 'Dès que possible'],
  ary: ['Machi mzerreb', 'F 3 chhor', 'Had chher', 'F a9reb we9t'],
};

export const serviceText = (service, language) => service[language] ?? service;
export const deadlineText = (index, language) => (DEADLINE_WORDS[language] ?? DEADLINES)[index];
```

### src/data/robot/knowledge/index.js
```js
import { MUSEUM_NOTES } from './museum';
import { OUAEL } from './ouael';
import { SELF } from './self';
import { WEBSITES } from './websites';
import { WORLD } from './world';

export const NOTES = [...OUAEL, ...WEBSITES, ...MUSEUM_NOTES, ...SELF, ...WORLD];
export { PROJECT_STORIES } from './projects';
export { TECH } from './tech';
```

### src/data/ui/index.js
```js
import ary from './ary';
import en from './en';
import fr from './fr';

export const UI = { ary, fr, en };

export const LANGUAGES = [
  { code: 'ary', name: 'Darija', tag: 'ary-Latn' },
  { code: 'fr', name: 'Français', tag: 'fr' },
  { code: 'en', name: 'English', tag: 'en' },
];

export const fillIn = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
```

### src/lib/robot/brain/index.js · signatures only
```js
import { PHRASES, ROOM_SUBJECTS, TURNS } from '@/data/robot/phrases';
import { nextQuestions } from './chips';
import { answerInstant } from './instant';
import { compile, strongest } from './match';
import { answerService, findNote, noteById, tellNote } from './notes';
import { answerAspect, answerProject, moreProject, tellProject } from './projects';
import { asksUnlisted, findTech, techNamed, tellTech } from './technologies';
import { toWords } from './text';

const TURN_WORDS = Object.entries(TURNS).map(([turn, words]) => ( … ));
const POLITE = new Set(['hello', 'thanks', 'howAreYou', 'praise', 'bye']);
const CERTAIN = 0.5;
const SHORT = 4;

function open(code, context) { … }

function answerTurn(asked, context) { … }

function answerSentence(sentence, context) { … }

export function think(question, { language = 'en', topic = null, told = [], place = null, touch = false } = {}) { … }
```

### src/lib/server/guard.js · signatures only
```js
import { SERVER } from '@/config/server.config';

const recent = new Map();
const daily = new Map();

const visitorOf = (request) => ( … ).split(',')[0].trim();

export function overLimit(request, bucket) { … }

export function sameOrigin(request) { … }

export async function readJson(request) { … }

export const refuse = (status, error) => Response.json({ error }, { status });
```

### src/portfolio2d/components/model3d/LabCanvas.jsx · signatures only
```jsx
'use client';

import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { EngineeringCore } from '@/portfolio2d/components/model3d/models/EngineeringCore';
import { GlbModel } from '@/portfolio2d/components/model3d/models/GlbModel';
import { ZelligeMedallion } from '@/portfolio2d/components/model3d/models/ZelligeMedallion';
import styles from '@/portfolio2d/components/model3d/LabCanvas.module.css';

const { lab } = PORTFOLIO2D_CONFIG;

function LabLights({ lightDeg }) { … }

function Bridge({ onReady }) { … }

function Model({ model, ...rest }) { … }

export function LabCanvas({ model, settings, active, controlsRef, onReady }) { … }
```

### src/portfolio2d/components/model3d/ModelLab.jsx · signatures only
```jsx
'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { SegmentedControl } from '@/portfolio2d/components/button/SegmentedControl';
import { ColorSwatches } from '@/portfolio2d/components/model3d/controls/ColorSwatches';
import { ModelPicker } from '@/portfolio2d/components/model3d/controls/ModelPicker';
import { RangeControl } from '@/portfolio2d/components/model3d/controls/RangeControl';
import { ToggleControl } from '@/portfolio2d/components/model3d/controls/ToggleControl';
import { useInView } from '@/portfolio2d/hooks/useInView';
import styles from '@/portfolio2d/components/model3d/ModelLab.module.css';

const LabCanvas = dynamic(() => import('@/portfolio2d/components/model3d/LabCanvas').then((m) => m.LabCanvas), { ssr: false });
const { lab } = PORTFOLIO2D_CONFIG;
const FINISHES = Object.entries(lab.finishes).map(([value, f]) => ( … ));
const DEFAULTS = { color: null, finish: 'glaze', wireframe: false, explode: 0, autoRotate: true, light: lab.lightDefaultDeg, zoom: false };

export function ModelLab({ hasWebGL, notify }) { … }
```

### src/portfolio2d/components/model3d/useLabMaterial.js · signatures only
```js
'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

const { finishes } = PORTFOLIO2D_CONFIG.lab;

export function useLabMaterial({ color, base, finish, wireframe, emissive }) { … }

export const damp = (current, target, lambda, delta) => current + (target - current) * (1 - Math.exp(-lambda * Math.min(delta, 0.05)));
```

### src/portfolio2d/components/model3d/controls/ColorSwatches.jsx · signatures only
```jsx
'use client';

import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

export function ColorSwatches({ swatches, value, onChange }) { … }
```

### src/portfolio2d/components/model3d/controls/ModelPicker.jsx · signatures only
```jsx
'use client';

import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

export function ModelPicker({ models, value, onChange }) { … }
```

### src/portfolio2d/components/model3d/controls/RangeControl.jsx · signatures only
```jsx
'use client';

import { useId } from 'react';
import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

export function RangeControl({ label, value, min, max, step, onChange, format = (v) => v }) { … }
```

### src/portfolio2d/components/model3d/controls/ToggleControl.jsx · signatures only
```jsx
'use client';

import styles from '@/portfolio2d/components/model3d/controls/controls.module.css';

export function ToggleControl({ label, checked, onChange }) { … }
```

### src/portfolio2d/components/model3d/models/EngineeringCore.jsx · signatures only
```jsx
'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { damp, useLabMaterial } from '@/portfolio2d/components/model3d/useLabMaterial';
import styles from '@/portfolio2d/components/model3d/LabCanvas.module.css';

const { coreLayers, explodeDamp, modelColors: C } = PORTFOLIO2D_CONFIG.lab;
const GAP = 0.42;
const SPREAD = 0.48;

export function EngineeringCore({ color, finish, wireframe, explode }) { … }
```

### src/portfolio2d/components/model3d/models/GlbModel.jsx · signatures only
```jsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ASSETS_CONFIG } from '@/config/assets.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { damp } from '@/portfolio2d/components/model3d/useLabMaterial';

const { finishes, explodeDamp } = PORTFOLIO2D_CONFIG.lab;

function prepare(scene, height) { … }

export function GlbModel({ path, height, color, finish, wireframe, explode }) { … }
```

### src/portfolio2d/components/model3d/models/ZelligeMedallion.jsx · signatures only
```jsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { buildTileGeometries } from '@/portfolio2d/components/background/InteractiveBackground/tileGeometry';
import { damp, useLabMaterial } from '@/portfolio2d/components/model3d/useLabMaterial';

const { explodeDamp, modelColors: C } = PORTFOLIO2D_CONFIG.lab;

const RINGS = [
  { tile: 'star', count: 1, radius: 0, scale: 4.2, mat: 'glaze' },
  { tile: 'star', count: 8, radius: 1.05, scale: 1.7, mat: 'stone' },
  { tile: 'square', count: 16, radius: 1.6, scale: 1.2, mat: 'glaze' },
  { tile: 'star', count: 24, radius: 2.1, scale: 0.95, mat: 'accent' },
];

export function ZelligeMedallion({ color, finish, wireframe, explode }) { … }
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
import { aimAtRobot, createHandGaze, updateHandGaze } from '@/scene/robot/robotGaze';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { createArrival, startArrival, updateArrival } from './arrivalCamera';
import { GUIDED, handlePhaseChange, updateGuidedCamera } from './guidedCamera';
import { createHeadBob, updateHeadBob } from './headBob';
import { createSeatRig, updateSeatCamera } from './seatCamera';
import { updateLens } from './lens';

const { damp } = THREE.MathUtils;
const onStep = (intensity) => emitVisitorEvent('footstep', { intensity });

export function CameraController({ bodyRef }) { … }
```

### src/scene/core/ContextGuard.jsx · signatures only
```jsx
'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { recoverScene } from '@/lib/recovery';

export function ContextGuard() { … }
```

### src/scene/core/SnapController.jsx · signatures only
```jsx
'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { requestViewTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';

const SETTLE_FRAMES = 14;
const IDLE_AFTER = 4;

export function SnapController() { … }
```

### src/scene/decor/tea/TeaService.jsx · signatures only
```jsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DETAILS } from '@/config/details.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { useVisitorStore } from '@/store/useVisitorStore';
import { createSteamMaterial } from './steamMaterial';
import { buildBands, buildGlasses, buildMint, buildPot, buildTea, buildTray } from './teaGeometry';
import { createPouring, updatePouring } from './teaPouring';

const T = DETAILS.tea;
const { colors, glass: G, glasses, tray, steam } = T;
const noRay = () => null;

function build() { … }

export function TeaService() { … }
```

### src/ui/Robot/ServiceDrawing.jsx · signatures only
```jsx
const DRAWINGS = {
  simple: <><path d="M15 21h18M15 27h12" /><rect x="15" y="33" width="26" height="9" fill="var(--tint)" /></>,
  dynamic: <><rect x="15" y="21" width="11" height="9" fill="var(--tint)" /><path d="M15 36h11M15 41h8M31 41l1-5 9-9 4 4-9 9z" /></>,
  ecommerce: <><path d="M19 27h18l2 15H17z" fill="var(--tint)" /><path d="M23 30v-5a5 5 0 0 1 10 0v5" /></>,
  enterprise: <><path d="M15 21v21M20 42v-8M27 42V29M34 42v-5M41 42V24" /><circle cx="41" cy="22" r="1.5" fill="var(--tint)" /></>,
};

export function ServiceDrawing({ id }) { … }
```

### src/ui/Robot/ServicePicker.jsx · signatures only
```jsx
'use client';

import { SERVICES, serviceText } from '@/data/robot/services';
import { useText } from '@/hooks/useText';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';
import { ServiceDrawing } from './ServiceDrawing';
import styles from './ServicePicker.module.css';
import tile from './tile.module.css';

export function ServicePicker() { … }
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
- omitted (budget): 651 files — see `[omitted]` in Structure
- too large: public/draco/draco_decoder.js (500 KB)
