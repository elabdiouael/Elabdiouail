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
