# Personalize the museum in 2 minutes

Everything a visitor reads or watches comes from three data files and two
drop-in folders. No 3D code needs to change.

## 1. Your CV — `/public/cv/cv.pdf`

Drop your PDF at `public/cv/cv.pdf`. The **Download Full CV (PDF)** button in
the CV modal and the classic view picks it up on the next page load. Until the
file exists, the button offers "Request my CV by email" instead and shows where
to put the file.

## 2. Project demo videos — `/public/assets/videos/`

Name the files after `videoUrl` in `src/data/exhibits.js`
(`project-1.mp4` … `project-6.mp4` by default).

| Setting | Recommended |
|---|---|
| Container / codec | MP4, H.264 (High profile), AAC audio |
| Resolution | 1280×720 or 1920×1080, 16:9 |
| Frame rate | 24–30 fps |
| Size | **under 8 MB per clip** (aim for 30–60 s at ~1.5–2.5 Mbit/s) |
| Web flag | `+faststart` so playback starts before the download ends |

One-line encode with ffmpeg:

```bash
ffmpeg -i input.mov -vf "scale=1280:-2,fps=30" -c:v libx264 -profile:v high -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart public/assets/videos/project-1.mp4
```

How playback works:

- **On the wall screens** the clip plays muted and looped, and only when you are
  within 11 m and facing it (max 2 screens at once on Ultra/High, 1 on
  Performance). Everything else is paused, so decoding never eats your FPS.
- **Missing file?** The screen shows an animated preview with the project title,
  stack and a "PLAY DEMO — Drop MP4 in /public/assets/videos/" badge.
- **Press E / click** a screen to open the theater: full video with sound,
  play/pause, scrubber, volume, fullscreen, highlights, stack and links.
- Optional `posterUrl` (e.g. `/assets/videos/project-1.jpg`) is shown before the
  video starts in the theater.

## 3. Your words — `src/data/`

| File | What it controls |
|---|---|
| `src/data/museumContent.js` | **All the text in one place:** `IDENTITY` (name, title, summary, email, GitHub, LinkedIn), `CAREER` (plaques on the Wing A wall, oldest → newest), `SKILLS` (vitrine pedestal), `PROJECTS_CONTENT` (title, subtitle, year, role, tech stack, highlights, links). Replace the placeholder email `hello@elabdiouael.dev` with your real one. |
| `src/data/exhibits.js` | Where each project hangs: `MOUNTS` (accent colour, oak slats, `screenMount(wall, along, side)`), in the same order as `PROJECTS_CONTENT`. Videos are `project-1.mp4` … `project-6.mp4` in that order. |

Adding a project = adding one object to `PROJECT_EXHIBITS`. It automatically
gets a screen, plaque, track spotlight, focus target, tour stop, theater modal
and a card in the classic view. The lounge's west wall (`loungeWest`,
`side` 1, `along` ≈ −4.8, clear of the oak-slat vignette) is still free for a
7th screen.

## 4. Real 3D assets (already downloaded)

The HDRI, scanned textures and models in `public/assets/` come from Poly Haven
(CC0). To re-download or change them:

```bash
npm run fetch-assets
```

The script checks that `api.polyhaven.com` is reachable, downloads the asset
IDs listed at the top of `scripts/fetch-museum-assets.mjs`, verifies every file,
optimizes heavy `.glb` files with `npx @gltf-transform/cli` (Draco + WebP
≤ 1024 px) and writes `public/assets/asset-manifest.json`.

## 5. Baked global illumination (optional, needs Blender 4.x)

> The wall geometry changed (wall junctions were fixed), so an older bake is
> ignored automatically. Re-run `npm run bake:lightmaps` to get Baked GI back.

The museum ships with a real-time **Architectural GI** shader (crevice and
corner occlusion + warm floor bounce, zero extra render passes). For true
multi-bounce ray-traced light, bake lightmaps with Blender Cycles:

```bash
npm run bake:lightmaps
```

Pass options after `--`, e.g. `npm run bake:lightmaps -- --samples=256`
(64 = quick preview, 128 = default, 256 = final). The command:

1. exports the static shell + light rig (`scripts/export-museum-shell.mjs`
   → `/tmp/museum-shell-raw.glb`, `/tmp/bake-lights.json`),
2. runs `blender --background --python scripts/bake_lightmaps.py` (Cycles,
   GPU if available, OIDN denoise, one 2048² lightmap per bake group),
3. checks `public/assets/baked/` (`museum-shell-baked.glb`, `lightmaps/*`,
   `bake-manifest.json`).

Reload the app: the Esc menu gets a **Lighting: Baked GI / Real-Time** switch.
Without Blender the command prints install instructions and exits; the app keeps
the real-time GI. If Blender is installed somewhere unusual, set `BLENDER_PATH`.
Re-bake after changing the floorplan, walls or lights. Bake tuning (light unit
factors, lightmap intensity, which fills dim in baked mode) is in
`src/config/gi.config.js`. In dev, `window.__exportMuseumToGLB()` downloads the
same export from the browser.

## 6. Tuning

All numbers live in `src/config/`: floorplan (`museum.config.js`), lights
(`lighting.config.js`), materials and post-processing (`scene.config.js`),
quality presets (`quality.config.js`), furniture (`furniture.config.js`),
room signs above the doors and framed art prints (`decor.config.js`),
sky/wind/sound (`atmosphere.config.js`), GI and lightmap bake (`gi.config.js`),
auto doors (`doors.config.js`), movement (`player.config.js`) and
keys/video proximity (`interaction.config.js`).
Visitor body, seating and cinema seats live in `visitor.config.js`;
footsteps, foley, reverb and room ambience in `audio.config.js`.

## 7. Living in the space

- **E** on a sofa or armchair sits down; **E**, **Space** or **WASD** stands
  back up. In the cinema, **← / →** switch between the screens you can see
  from that seat and **Enter** opens the project.
- **C** crouches. **M** turns on sound: footsteps change between stone and
  rugs, leather creaks when you sit, the cinema hums and the courtyard
  carries wind and birdsong.
- **L** cycles the atmosphere: Morning, Golden Hour, Night Museum (the
  coves, sconces and courtyard uplights glow at night). The pill top-left
  shows the current one; it is remembered between visits.
- **P** enters Photo Mode: the HUD hides, the round shutter saves a PNG of
  the frame. **P** or **Esc** leaves it.
- **E** on the laptop at the reception desk opens the Visitor Terminal:
  jump to any room, read the CV overview, download the PDF.
- **V** shows a rigged avatar once you set `avatar.modelPath` in
  `visitor.config.js` to a `.glb` with the clips `idle`, `walk`, `sit_down`,
  `sit_idle` and `stand_up` (rename them under `avatar.clips` if needed).
  With no model set, V does nothing.

## 8. The 2D architectural portfolio (`src/portfolio2d/`)

The 2D site is the editorial twin of the museum: it reads the same data
(`src/data/museumContent.js` → `cv.js` / `exhibits.js`) and the same
atmosphere (`useMoodStore` — Morning / Golden Hour / Night Museum, also `L`).
Only one of the two is mounted at a time, so the 3D museum's GPU memory is
freed while you browse in 2D.

| URL | Opens |
|---|---|
| `/` or `/?mode=2d` | 2D portfolio (the default — set `routing.default2D: false` to open on the museum) |
| `/?mode=3d` | 3D museum |
| `/?mode=3d&exhibit=kyntus-nexus` | 3D museum, standing in front of that exhibit |
| `/?mode=2d&exhibit=safevision` | 2D portfolio with that case study open |

Exhibit ids: the project ids in `PROJECTS_CONTENT`, the timeline ids in
`CAREER` (`tl-…`), `skills` and `cv-header`.

Keys in 2D: `Ctrl/⌘ + K` command palette, `L` cycle the atmosphere, `M`
sound, `← / →` browse case studies, `Esc` close.

Every timing, colour per mood, hover strength and zellige parameter is in
`src/config/portfolio2d.config.js`. A project's filter category is the
`category` field of its entry in `PROJECTS_CONTENT`.

### Adding your projects (2D only)

The 2D "Work" list shows the museum's six exhibits **plus** everything in
`EXTRA_PROJECTS` in `src/data/projects2d.js`. Copy the commented template
there once per project: give it a unique `id`, a `category` (new categories
appear in the filter bar automatically), and point `videoUrl` at your clip,
e.g. `/assets/videos/my-project.mp4` (H.264, 720p/1080p, < 8 MB). Until the
file exists the card shows the animated preview instead. Extra projects do
not get a screen in the 3D museum, so their "View in 3D" button is hidden.

### What drives the motion

- **GSAP** (ScrollTrigger, SplitText, Flip) — text reveals, pinned manifesto
  and journey track, counters, filter animation.
- **Lenis** — smooth scroll, fed into ScrollTrigger.
- **The stage** (`src/portfolio2d/stage/`) — one fixed Three.js canvas behind
  the whole page: a shader background and ~500 glazed zellige tiles that
  re-form into a rosette, a storm, a sphere, a helix and a floor as you
  scroll, part around the cursor and spin with scroll speed. Formation sizes,
  tile counts and palettes per mood are in `stage` in
  `src/config/portfolio2d.config.js`.

Everything honours `prefers-reduced-motion` (no smooth scroll, no pinning).

### Your skill levels

The **Level** section (ladder, radar, gauge cards, sortable table) reads
`src/data/skillLevels.js`. The numbers there are a starting guess: set each
skill's `level` (0–100) and `since` (first year you used it) to how you rate
yourself. Tiers (Learning / Working / Advanced / Expert) and their thresholds
are in the same file; years and project counts are computed.

### 3D Lab

The **3D Lab** section lets visitors orbit, recolor, explode, relight and
save a PNG of a model. Models, swatches, finishes and the Engineering Core's
layer labels are in `lab` in `src/config/portfolio2d.config.js`; a GLB
entry only needs `kind: 'glb'`, a `path` and a `height` in meters.

### Where the code lives

```
src/portfolio2d/
  Portfolio2D.jsx            page composition
  sections/                  one file per section (Hero, About, Skills, Level, Lab, Journey, Work, Contact…)
  components/
    animation/               Preloader, Marquee, SmoothScroll, KineticText, ArchIris
    background/InteractiveBackground/   the fixed 3D zellige stage
    brand/                   Monogram, icons, LiveClock, zellige/KhatamStar
    button/                  Magnetic, MoodSwitch, SoundSwitch, SegmentedControl, CvLink, PortalOrb
    card/                    WorkRow, JourneyCard, SkillLevelCard
    chart/                   RadarChart, LevelGauge, ProgressLadder
    table/                   SkillMatrixTable
    model3d/                 ModelLab, LabCanvas, models/, controls/
    navigation/              Navbar, CompassRail, CommandPalette
    feedback/  form/  modal/  preview/
  motion/                    GSAP + Lenis setup, scroll bus, section motion hook
  hooks/  utils/
```
