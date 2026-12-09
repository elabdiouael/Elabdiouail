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
