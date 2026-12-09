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
