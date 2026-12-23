# CLAUDE.md — Project Rules ("The Gallery" 3D Portfolio)

## Non-negotiable rules
1. **Next.js App Router**, JavaScript (`.jsx` / `.js`). No TypeScript unless explicitly requested.
2. **Styling: pure CSS + CSS Modules (`*.module.css`) only.** Never install or use Tailwind, styled-components, or any CSS-in-JS. Global tokens live as CSS variables in `src/app/globals.css`.
3. **Clean architecture: one responsibility per file.** Every 3D object, controller, hook, and UI piece lives in its own file. No monolithic components (soft limit ~150 lines per file; split if a file grows past that).
4. **No magic numbers in components.** Every tunable value (room size, player speed, jump, focus distance, lerp speeds, colors, light intensities) lives in `src/config/*.js` so the whole experience can be tweaked from one place.
5. **Data-driven.** Adding a project = adding one object in `src/data/exhibits.js`; CV content lives in `src/data/cv.js`. No code changes elsewhere.
6. **Visual direction:** bright, minimal, contemporary museum. Matte white plaster and warm architectural concrete walls, honed travertine floor, oak slats, soft daylight from a skylight. Accents: royal/deep blue (`#1E3A8A`-ish) and emerald (`#047857`-ish) for glows, UI highlights, and the focus state. **No dark/neon "gamer" look.**
7. **Strict stack:** Do not add dependencies beyond `next`, `react`, `react-dom`, `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, and `zustand` without explicit approval.

## Architecture & Performance Conventions
- **Client-only 3D:** `Experience` is loaded via `next/dynamic` with `{ ssr: false }` inside a `'use client'` boundary. The HUD is standard React DOM rendered outside `<Canvas>`.
- **Zustand subscriptions:** Components subscribe via granular selectors (`useGameStore((s) => s.focusedId)`). Inside `useFrame`, always read state via `useGameStore.getState()`, never via reactive subscription.
- **Single raycast & single active video:** `useFocusRaycast` performs one center-camera raycast against registered exhibit meshes on a throttled interval, updating `focusedId` only when changed. `videoExhibitManager` plays only the nearest screens in front of the camera (capped per quality preset) and swaps to `VideoTexture` only after a frame has decoded.
- **Bakeable shell:** static architecture meshes carry a deterministic `name` and `userData.bakeGroup` (`src/baking/bakeRegistry.js`); dynamic, transparent or emissive objects never do. Each bake group has two live-tinted lightmap layers (fixtures; daylight, or the film for `cinema`). After changing walls, floors, monoliths, furniture or lights, bump `shellVersion` in `gi.config.js` if the shell geometry changed and re-run `npm run bake:lightmaps` (the app falls back to the procedural Architectural GI when no bake matches). In baked mode no real-time point, spot or area lights are mounted.
- **Fast start:** the scene loads only `public/assets/boot` before entry (`npm run assets:boot` after changing an asset, `npm run bake:probes` after changing walls, lights or large furniture); `SceneWarmup` prepares it in slices while the render loop is stopped. Every new effect needs a cheap path for the `lite` preset, which draws without the composer: custom `ShaderMaterial`s must include `<tonemapping_fragment>` and `<colorspace_fragment>`.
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
