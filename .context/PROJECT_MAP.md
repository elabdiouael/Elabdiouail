# Project: Elabdiouail
_llm_extractor v3.0 · 2026-12-26 16:26 · 37 files · ~14,713 tokens_

> **How to read:** comments and import/using/package lines are stripped; files marked `[sig]` show signatures only: `{ … }` / `...` = body omitted; `[omitted]` = exists in the project but left out (token budget); `***` = redacted secret.

## Overview
**Stack:** Next.js 16, React 19, Three.js, R3F, Zustand, GSAP
**Files:** js 385, jsx 276, css 103, py 19, md 6, json 4, yaml 3
**Manifests:**
- `package.json` — scripts: dev=`next dev` | build=`next build` | build:pages=`NEXT_OUTPUT=export NEXT_PUBLIC_BASE_PATH=${NEXT_PUBLIC_BASE_PATH:-/Elabdiouail} next build` | start=`next start` | lint=`eslint` | fetch-assets=`node scripts/fetch-museum-assets.mjs` | assets:boot=`node scripts/build-boot-assets.mjs` | model:museum=`node scripts/model-museum.mjs` | bake:probes=`node scripts/bake-probes.mjs` | bake:lightmaps=`node scripts/run-lightmap-bake.mjs` | export:shell=`node scripts/export-museum-shell.mjs` · deps: @react-three/drei@10.7.9, @react-three/fiber@9.8.2, gsap@3.15.1, lenis@1.3.30, next@16.5.1, react@19.3.1, react-dom@19.3.1, three@0.187.0, zustand@5.1.0 · devDeps: eslint, eslint-config-next

### Front routes
- pages: `/`
- api: `/og.png [GET]`

## Structure
```
Elabdiouail/
  .github/workflows/ (3 files omitted)
  public/ (5 files omitted)
  scripts/
    blender/ (18 files omitted)
    lib/ (7 files omitted)
    model-museum.mjs
    … +6 files omitted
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
    baking/ (8 files omitted)
    config/
      server.config.js
      site.config.js
      stars.config.js
      strata.config.js
      touch.config.js
      visitor.config.js
      voyage.config.js
      weather.config.js
      … +24 files omitted
    data/
      robot/
        knowledge/
          index.js
          … +7 files omitted
        speech/ (4 files omitted)
        services.js
        … +8 files omitted
      ui/
        index.js
        ary.js [omitted]
        en.js [omitted]
        fr.js [omitted]
      … +11 files omitted
    hooks/ (11 files omitted)
    lib/
      audio/ (7 files omitted)
      robot/
        brain/
          index.js [sig]
          … +8 files omitted
        speech/ (5 files omitted)
        … +14 files omitted
      server/
        guard.js [sig]
        claude.js [omitted]
        mailer.js [omitted]
        robotPrompt.js [omitted]
      … +32 files omitted
    portfolio2d/
      components/
        animation/ (8 files omitted)
        bloom/ (5 files omitted)
        boarding/ (5 files omitted)
        brand/ (5 files omitted)
        button/ (5 files omitted)
        card/ (6 files omitted)
        chart/ (6 files omitted)
        demo/ (15 files omitted)
        faq/ (2 files omitted)
        feedback/ (6 files omitted)
        form/ (2 files omitted)
        hud/ (7 files omitted)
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
          LabCanvas.jsx [sig]
          ModelLab.jsx [sig]
          useLabMaterial.js [sig]
          LabCanvas.module.css [omitted]
          ModelLab.module.css [omitted]
        navigation/ (3 files omitted)
        preview/ (4 files omitted)
        star/ (4 files omitted)
        table/ (2 files omitted)
        type/
          LivingText.jsx [sig]
          spell.js [sig]
          LivingText.module.css [omitted]
        voyage/
          crossing/ (9 files omitted)
          guide/ (3 files omitted)
          surfaces/
            index.js
            … +11 files omitted
          weather/ (2 files omitted)
          … +19 files omitted
      feel/ (10 files omitted)
      hooks/ (10 files omitted)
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
      architecture/ (24 files omitted)
      assets/ (6 files omitted)
      atmosphere/ (7 files omitted)
      audio/ (1 files omitted)
      cinema/ (21 files omitted)
      core/
        ContextGuard.jsx [sig]
        SnapController.jsx [sig]
        … +12 files omitted
      decor/ (5 files omitted)
      exhibits/ (31 files omitted)
      exterior/ (14 files omitted)
      furniture/ (11 files omitted)
      interactions/ (3 files omitted)
      lighting/ (27 files omitted)
      materials/ (13 files omitted)
      physics/ (3 files omitted)
      postprocessing/ (13 files omitted)
      robot/ (14 files omitted)
      stars/ (3 files omitted)
      visibility/ (5 files omitted)
      AtmosphereLayer.jsx [omitted]
      Environment.jsx [omitted]
      Experience.jsx [omitted]
      MuseumScene.jsx [omitted]
    store/ (14 files omitted)
    ui/
      Fallback/ (6 files omitted)
      HUD/ (37 files omitted)
      Inspect/ (13 files omitted)
      Loading/ (8 files omitted)
      Robot/
        ServiceDrawing.jsx [sig]
        ServicePicker.jsx [sig]
        … +46 files omitted
      Stars/ (8 files omitted)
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
| Wing A — About & Career (rammed earth, oak herringbone) | The career wall: 60 cm of layered earth with one lit niche per step, each holding an object modelled in Blender; a slot of skylight grazing it, the CV header, the skills as glass core samples, reading nook (two armchairs, woven rug, travertine side table, 2700 K lamp) |
| Wing B, foyer (ink plaster, oak slats, blue carpet) | Project screens under a luminous ceiling, a real 8 mm projector and film camera on plinths, programme board |
| Wing B, auditorium | 6.4 m screen, stepped rows of velvet recliners you can sit in, fabric panels with LED seams, star ceiling, curtains, projection booth with a dusty beam; the film on screen lights the room |
| Lounge | Oak-slat soffit with LED reveal, chairs on a rug, glazing onto a zen courtyard |
| Courtyard (5 m deep) | Raked basalt gravel, stepping stones, dark rippling water strip, cedar slat screen, swaying instanced bamboo and ferns, warm uplights |

Three **automatic double sliding glass doors** (fluted tinted glass, bronze pulls, overhead track, sensor LED) join the atrium to the wings and the lounge. They open within 2.8 m (3.2 m when looking at them), glide in 0.65 s, close past 3.8 m, and their leaves are kinematic colliders.

## Controls

`WASD` move · `Shift` sprint · mouse look · `E` / click inspect · `T` guided tour (`←/→`) · `N` museum map · `F` FPS & draw calls · `M` ambient sound · `B` frees the mouse (point and click without turning the view, `B` again to look around) · `Esc` menu (Ultra / High / Performance / Lite presets). Without pointer lock, drag to look.

**Phones and tablets:** the museum runs full screen in landscape (it asks for a turn first): left thumb on the joystick (push further to run), right thumb to look, tap an exhibit to open it, and one button for whatever is in view. The view turns the way the finger goes; *Look speed* is in the menu. Tunables: `src/config/touch.config.js`.

**Focus mode on phones:** turning the phone sideways gives the museum the whole screen; the *Exit* button gives the browser back. Android and iPad use the Fullscreen API. iPhone has none for web pages, so one swipe up tucks Safari's bars away (`FocusGate`, `SwipeUpPage`), and *Share → Add to Home Screen* opens the museum as an app with no bars at all (`src/app/manifest.js`).

**Small details:** the mint tea that pours itself when you take a lounge chair, the star lanterns of the reading corner, the fountain in the courtyard pool (`src/scene/exterior/fountain`) and the butterflies above it are tuned in `src/config/details.config.js`.

**Museum map:** a live mini-map (bottom right) shows where you stand and where you look. `N` (or *Museum Map* in the pause menu) opens the full plan: click any exhibit pin to stand in front of it, or jump straight to a room. Tunables live in `src/config/minimap.config.js`.

**Three languages:** the entrance asks for Darija, French or English, and the whole museum interface follows (`src/data/ui`, also in the `Esc` menu). The project texts stay in the language they are written in.

**Zelli welcomes and leads:** at the door the robot asks where to go: order a website, see the museum and the career, or see the projects. Then it flies ahead, waits, and calls you when you stay behind. `H` takes its hand (it walks you there), `J` skips the walk, `G` goes on to the next stop, `X` lets you walk alone. "Take me to..." in the conversation does the same. The routes are in `src/data/robot/routes.js`, what it says at each stop in `stops.js`. With the sound on it also speaks, in its own robot voice.

**Zelli, the robot companion:** `R` talks to the robot that follows you: questions in four languages, buttons that act (tour, map, light, CV, a room), website orders, and a letter it delivers by email. Optional server keys are described in `PORTFOLIO_SETUP.md` §9.

**The career wall:** the CV as a real museum shows it. Every step of `CAREER` has a niche in a wall of rammed earth, with an object that tells it: the CRT of the first PHP, the travel case of the freelance years, a system built like a building, a kanban board, a neural network in brass, a microphone in front of its room, the billing engine that prints 100 000 lines. Sizes, light and lettering are in `src/config/career.config.js`; a new step gets its niche by itself, and a plain block until its object is modelled.

**Blender:** the objects, the three wall finishes (earth, board-marked concrete, combed plaster) and the light are all made by the scripts in `scripts/blender`. `npm run model:museum` rebuilds objects and finishes, `npm run bake:lightmaps` the light. One file per object in `scripts/blender/artifacts`; colour, roughness, metal and glow live in the vertices, so the seven objects together are one draw call and 330 KB.

**The robot's voice:** Zelli does not use the voice of the browser. `src/lib/robot/speech` turns a sentence into sounds (Darija, French, English, Arabic; rules in `src/data/robot/speech`) and synthesises them with a formant voice in Web Audio, so it sounds the same on every device.

**The lost stars:** Zelli's seal lost its eight stars, four on the 2D pages and four in the museum. What you find is kept on your device and shown as a seal that fills up (`O` in the museum shows the hints). All eight turn Zelli's fez gold. Places and hints are in `src/data/stars.js`.

**2D portfolio:** a walk between worlds, one per chapter (a planet of layered earth, of ledgers, of books, a star, a moon, home at night). Scrolling walks you through a row of steel gates behind Zelli; the next world shows through the last one until you step into it, and gives the page its colours. Worlds are set in `src/config/voyage.config.js`, the walk in `src/config/crossing.config.js`, the air of each world in `src/config/weather.config.js`. On a phone the entrance door asks for tilt, sound and vibration: leaning the phone looks around, shaking it breaks a world, a sideways swipe spins it (`src/config/feel.config.js`).

## Rendering & performance design

- **Fast start:** every device opens the museum from small copies of the assets (`public/assets/boot`, about 4 MB); High and Ultra swap in the full textures after entering. Shaders, uploads and room reflections are prepared in short slices behind the loading page, whose layers of earth rise with the real progress.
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

### scripts/model-museum.mjs
```js
#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { blenderCommand, findBaker } from './lib/blender.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPTS = path.join(ROOT, 'scripts', 'blender');
const OUT = path.join(ROOT, 'public', 'assets', 'models', 'career_objects.glb');
const COMPRESS = ['--yes', '@gltf-transform/cli@4', 'draco'];
const PRECISION = ['--quantize-position', '14', '--quantize-normal', '9', '--quantize-texcoord', '10', '--quantize-color', '8'];

function run(cmd, args) {
  const { status } = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' });
  if (status !== 0) process.exit(status || 1);
}

const baker = findBaker();
if (!baker.blender && !baker.bpy) {
  console.log('Blender was not found: the committed objects and finishes stay in use (see README, "Blender").');
  process.exit(0);
}
const wanted = process.argv.slice(2);
const wants = (part) => !wanted.length || wanted.includes(part);

if (wants('surfaces')) run(...blenderCommand(baker, path.join(SCRIPTS, 'make_surfaces.py')));
if (wants('artifacts')) {
  const raw = path.join(mkdtempSync(path.join(os.tmpdir(), 'museum-objects-')), 'raw.glb');
  run(...blenderCommand(baker, path.join(SCRIPTS, 'make_artifacts.py'), [`--out=${raw}`]));
  run('npx', [...COMPRESS, raw, OUT, ...PRECISION]);
}
run(process.execPath, [path.join(ROOT, 'scripts', 'build-boot-assets.mjs')]);
```

### src/app/layout.jsx
```jsx
import { Bodoni_Moda, El_Messiri, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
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

const messiri = El_Messiri({
  variable: '--font-messiri',
  subsets: ['latin'],
  display: 'swap',
});

const bodoni = Bodoni_Moda({
  variable: '--font-bodoni',
  subsets: ['latin'],
  axes: ['opsz'],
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${messiri.variable} ${bodoni.variable}`}>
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

### src/config/stars.config.js
```js
export const STARS = {
  storageKey: 'lost-stars',
  size: 0.13,
  depth: 0.035,
  colors: { gold: '#e9b44c', glow: '#ffcf7a' },
  emissive: 0.55,
  halo: { size: 0.62, opacity: 0.34 },
  spin: 1.1,
  bob: { height: 0.05, speed: 1.7 },
  found: { seconds: 0.9, spin: 14, rise: 0.35, grow: 0.8 },
  chime: [0, 4, 7, 12, 16],
  fanfare: [0, 4, 5, 7, 8, 11, 12, 16, 19, 24],
  chimeStep: 0.09,
};
```

### src/config/strata.config.js
```js
export const STRATA = {
  swing: 0.011,
  points: 28,

  museum: {
    fillTo: 0.9,
    layers: [
      [9, '#a98563'], [5, '#c39f79', '#1e3a8a'], [8, '#b8926c'], [4, '#dcc6a4'], [10, '#c9a882'], [3, '#8f9f86', '#047857'],
      [8, '#d8bf9b'], [6, '#bf9a76'], [9, '#e3d2b5', '#c79a58'], [5, '#cfb08a'], [8, '#ddc8a8'], [4, '#c4a37f'], [9, '#ebdfc9'], [6, '#d9c4a2'], [6, '#f1e8d8'],
    ],
    followRate: 3.2,
    robotRate: 7,
    robotAt: 0.85,
    openMs: 1150,
  },

  night: {
    layers: [
      [8, '#101c58'], [5, '#16277a', '#e9b558'], [9, '#0f1a50'], [4, '#1b3a7c'], [10, '#122062'], [3, '#0d5a4a', '#5fe0b0'], [8, '#17297c'], [6, '#0f1b55'],
      [9, '#1a3088', '#e9b558'], [5, '#112064'], [9, '#1c2f86'], [4, '#0c5548'], [9, '#142570'], [6, '#1b2f84', '#ffd79a'], [8, '#101b52'],
    ],
  },
};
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

### src/config/voyage.config.js
```js
export const VOYAGE = {
  leg: 90,
  landing: 5.5,
  drift: { wide: [0.5, 0.5, 0], upright: [-0.9, -1.5, 1.4], turn: 1.7, dim: 0.62 },
  approach: 150,
  clearance: 1.35,

  camera: { follow: 5, ease: 0.45, fov: 40, near: 0.1, far: 400, parallax: 0.5, damp: 2.2, bank: 0.05, warpFov: 16, warpAt: 90, shake: 0.16 },

  stars: { count: 1200, countTouch: 600, box: [90, 60, 130], size: 1.25, stretch: 0.075, damp: 6, colors: ['#ffffff', '#cfe0ff', '#ffe2b8'] },

  shards: { count: 420, countTouch: 220, size: 0.12, burst: 3.4, clear: [-0.1, 0.35] },

  touch: { damp: 7, radius: 0.34, waveSpeed: 1.5, waveSeconds: 3 },
  chaosDamp: 3.4,
  stillFade: 0.35,

  budget: { dpr: [1.5, 1.25, 1, 0.8, 0.6], startTouch: 1.5, slowMs: 21, frames: 40, worthIt: 0.88 },

  worlds: {
    atrium: {
      sky: ['#070c26', '#1c2f86', '#f2b765'], accent: '#ffc46b', sun: [-0.62, 0.62, 0.48],
      bodies: [{ surface: 'strata', cells: 11, colors: ['#1d3fb0', '#0d8a5f', '#f0a93a', '#f2ede0'], place: [9.8, -3.2, -17, 8.6], portrait: [1.6, 4.9, -17, 4.3], spin: 0.028, air: ['#8fb0ff', 1], ring: [1.22, 1.5], tilt: [0.42, 0, -0.32] }],
    },
    kyntus: {
      sky: ['#03181f', '#0c5560', '#ffcf6b'], accent: '#ffd27a', sun: [0.7, 0.5, 0.3],
      bodies: [{ surface: 'ledger', colors: ['#06323a', '#ffd27a', '#39d6a4', '#ff5d5d'], place: [3.6, 3.4, -19, 5.4], portrait: [0.6, 4.7, -17, 3.6], spin: 0.02, air: ['#5fe0d0', 0.8], ring: [1.3, 1.9], tilt: [0.2, 0, 0.5] }],
    },
    kqualite: {
      sky: ['#190c22', '#63264a', '#ffa066'], accent: '#ffab73', sun: [-0.7, 0.4, 0.5],
      bodies: [{ surface: 'bands', colors: ['#7c2c46', '#e8875a', '#ffd9a0', '#401a3a'], place: [3.8, 3.6, -20, 4.6], portrait: [0.2, 4.8, -18, 2.9], spin: 0.05, air: ['#ffb38a', 0.8], ring: [1.45, 2.15], dial: true, tilt: [0.36, 0, -0.42] }],
    },
    diagblood: {
      sky: ['#17040e', '#671026', '#ff8f7d'], accent: '#ff8f84', sun: [0.55, 0.6, 0.5],
      bodies: [{ surface: 'blood', colors: ['#5a0616', '#c5122e', '#ff6a5e', '#ffd8cf'], place: [3.4, 3.4, -19, 5.2], portrait: [0.4, 4.8, -17, 3.6], spin: 0.03, air: ['#ff5a5a', 1.1], ring: [1.2, 1.34], tilt: [0.1, 0, 0.2] }],
    },
    safevision: {
      sky: ['#031a17', '#0f5e4c', '#cdf5c2'], accent: '#a5edbd', sun: [-0.5, 0.7, 0.6],
      bodies: [{ surface: 'eye', colors: ['#dfe9e0', '#f2a63a', '#0a7a5a', '#06120f'], place: [3.6, 3.2, -19, 5], portrait: [0, 4.8, -17, 3.5], spin: 0, air: ['#9ff0c8', 0.9], ring: [1.25, 1.55], tilt: [1.35, 0, 0.2] }],
    },
    level: {
      sky: ['#1c0a08', '#8a3514', '#ffc65a'], accent: '#ffc65a', sun: [0, 0, 1],
      bodies: [{ surface: 'star', colors: ['#ffcf5c', '#ff8a2a', '#d8401c', '#fff3cf'], place: [9.6, 7, -22, 4], portrait: [1.6, 5.4, -18, 2.6], spin: 0.03, air: ['#ff9a3c', 2.6], ring: [1.35, 1.8], tilt: [0.5, 0, 0.35] }],
    },
    lab: {
      sky: ['#0b1018', '#37475f', '#dbe5f5'], accent: '#d5e2f7', sun: [-0.85, 0.35, 0.25],
      bodies: [{ surface: 'moon', colors: ['#8d97a8', '#c9d1dc', '#5c6678', '#f3f6fb'], place: [8.2, 4, -21, 4.8], portrait: [1.6, 5.2, -18, 2.8], spin: 0.02, air: ['#c8d6f0', 0.25], ring: [1.4, 1.9], tilt: [0.3, 0, 0.3] }],
    },
    timeline: {
      sky: ['#170b26', '#7a2c55', '#ffb067'], accent: '#ffbc7d', sun: [0.75, 0.42, -0.1],
      bodies: [
        { surface: 'dunes', colors: ['#c8692e', '#f0a85a', '#6e2a35', '#ffe0ad'], place: [0, -21.5, -24, 19], portrait: [0, -14.4, -22, 12], spin: 0.012, air: ['#ffa066', 1.2] },
        { surface: 'moon', colors: ['#b98ba0', '#f0d4cf', '#7a5068', '#ffffff'], place: [8.4, 5.6, -26, 1.2], portrait: [1.7, 6, -22, 0.7], spin: 0.05, air: ['#ffd0c0', 0.3] },
      ],
    },
    exhibits: {
      sky: ['#060f20', '#1e4480', '#9accff'], accent: '#a3d0ff', sun: [-0.6, 0.55, 0.5],
      bodies: [{ surface: 'archive', colors: ['#10254a', '#3f78c9', '#e8b45a', '#eaf2ff'], place: [8.8, 3.4, -21, 6], portrait: [1.4, 5.2, -18, 3.2], spin: 0.03, air: ['#8dc0ff', 0.9], ring: [1.3, 1.42], tilt: [0.25, 0, 0.3] }],
    },
    doors: {
      sky: ['#0b0a24', '#3a2c82', '#ff9aa0'], accent: '#ffb0b0', sun: [-0.4, 0.75, 0.5],
      bodies: [
        { surface: 'strata', cells: 6, colors: ['#d63c43', '#8c1a28', '#ffb35a', '#ffe9dd'], place: [0.4, 4.6, -22, 1.6], portrait: [-1.9, 3.7, -19, 1.05], spin: 0.09, air: ['#ff8a8a', 0.8] },
        { surface: 'strata', cells: 6, colors: ['#149a68', '#0a5a46', '#f0c25a', '#e6f5e8'], place: [5.2, 4.9, -23, 1.6], portrait: [0.1, 4.6, -20, 0.95], spin: -0.08, air: ['#7df0c0', 0.8], ring: [1.35, 1.75], tilt: [0.4, 0, 0.3] },
        { surface: 'strata', cells: 6, colors: ['#f0a93a', '#a85a14', '#3c5fd0', '#fff2d6'], place: [9.6, 4.3, -22, 1.7], portrait: [1.95, 3.4, -19, 1.1], spin: 0.07, air: ['#ffd27a', 0.8] },
      ],
    },
    contact: {
      sky: ['#04122e', '#1c66bb', '#ffd9a0'], accent: '#ffd08a', sun: [0.42, 0.3, -0.72],
      bodies: [{ surface: 'home', colors: ['#0b3f86', '#2f7d4c', '#c9a463', '#f4f8ff'], place: [0, -23.4, -24, 17.5], portrait: [0, -17.4, -22, 10.5], spin: 0.014, air: ['#7cc0ff', 1.8] }],
    },
  },
};
```

### src/config/weather.config.js
```js
export const WEATHER = {
  count: 84,
  countTouch: 46,
  box: { wide: [22, 13, 20], upright: [9, 14, 18] },
  readLift: 9,
  lean: [3.4, 2.2],
  leave: [4, 26],
  arrive: 14,
  opacity: 0.9,
  hush: 0.68,

  worlds: {
    atrium: { kind: 'shard', size: 0.17, flow: [0.12, -0.34, 0], tumble: 0.9, sway: 0.3, colors: ['#2d55d8', '#14a06c', '#f7b445', '#fbf3e2'] },
    kyntus: { kind: 'row', size: 0.09, flow: [0, 0.7, 0], tumble: 0, sway: 0, colors: ['#ffd27a', '#39d6a4', '#5fe0d0', '#ff7d6d'] },
    kqualite: { kind: 'dial', size: 0.21, flow: [0.1, 0.16, 0], tumble: 0.35, sway: 0.25, colors: ['#ffab73', '#ffd9a0', '#e8875a', '#ff8f84'] },
    diagblood: { kind: 'cell', size: 0.25, flow: [0.75, 0.12, 0.2], tumble: 0.7, sway: 0.35, colors: ['#e0203c', '#b80f2a', '#ff5a5a', '#c5122e'] },
    safevision: { kind: 'frame', size: 0.27, flow: [0.16, 0.05, 0], tumble: 0, sway: 0.5, colors: ['#a5edbd', '#cdf5c2', '#f2a63a', '#7be0b0'] },
    level: { kind: 'ember', size: 0.11, flow: [0.1, 1.15, 0], tumble: 0, sway: 0.7, colors: ['#ffcf5c', '#ff8a2a', '#ff5a2a', '#fff0c4'] },
    lab: { kind: 'dust', size: 0.06, flow: [0.05, 0.05, 0.05], tumble: 0, sway: 0.4, colors: ['#dbe5f5', '#aebbd0', '#ffffff', '#c9d1dc'] },
    timeline: { kind: 'sand', size: 0.028, flow: [3.6, -0.16, 0], tumble: 0, sway: 0.18, colors: ['#ffd9a0', '#f0a85a', '#ffbc7d', '#ffe9c9'] },
    exhibits: { kind: 'page', size: 0.21, flow: [0.22, -0.3, 0], tumble: 0.55, sway: 0.6, colors: ['#eaf2ff', '#cfe0ff', '#f6edd9', '#a3d0ff'] },
    doors: { kind: 'petal', size: 0.17, flow: [0.34, -0.42, 0], tumble: 0.85, sway: 0.7, colors: ['#ff8a9a', '#ffc2c4', '#e0566f', '#ffd9d0'] },
    contact: { kind: 'lamp', size: 0.21, flow: [0.06, 0.34, 0], tumble: 0, sway: 0.28, colors: ['#ffb35a', '#ffd08a', '#ff9a4a', '#ffe0ad'] },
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
import { createObjectMaterial } from '@/scene/materials/objectMaterial';
import { damp } from '@/portfolio2d/components/model3d/useLabMaterial';

const { finishes, explodeDamp } = PORTFOLIO2D_CONFIG.lab;

function prepare(scene, height, node) { … }

export function GlbModel({ path, height, node, color, finish, wireframe, explode }) { … }
```

### src/portfolio2d/components/type/LivingText.jsx · signatures only
```jsx
'use client';

import { Fragment, useEffect, useMemo, useRef } from 'react';
import { spell } from '@/portfolio2d/components/type/spell';
import styles from '@/portfolio2d/components/type/LivingText.module.css';

export function LivingText({ children }) { … }
```

### src/portfolio2d/components/type/spell.js · signatures only
```js
export function spell(text) { … }
```

### src/portfolio2d/components/voyage/surfaces/index.js
```js
import { archive } from './archive';
import { bands } from './bands';
import { blood } from './blood';
import { dunes } from './dunes';
import { eye } from './eye';
import { home } from './home';
import { ledger } from './ledger';
import { moon } from './moon';
import { star } from './star';
import { strata } from './strata';

export const SURFACES = { archive, bands, blood, dunes, eye, home, ledger, moon, star, strata };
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
- omitted (budget): 759 files — see `[omitted]` in Structure
- too large: public/draco/draco_decoder.js (500 KB)
