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
| `src/data/museumContent.js` | **All the text in one place:** `IDENTITY` (name, title, summary, email, GitHub, LinkedIn), `CAREER` (niches of the career wall in Wing A, oldest → newest), `SKILLS` (glass core samples: one per pillar, one layer per skill), `PROJECTS_CONTENT` (title, subtitle, year, role, tech stack, highlights, links). Replace the placeholder email `hello@elabdiouael.dev` with your real one. |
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

### The museum's own objects and walls (Blender)

What hangs on the career wall and what the walls are made of is modelled by
Python scripts, not downloaded:

| Script | Makes |
|---|---|
| `scripts/blender/artifacts/<step>.py` | the object of the career step `tl-<step>` (one file each, built with the small kit in `kit.py`) |
| `scripts/blender/surfaces/finishes.py` | rammed earth, board-marked concrete, combed plaster |

To give a new career step its object, copy one of the files, name it like the
step's id without `tl-`, and run:

```bash
npm run model:museum -- artifacts
```

Until then the niche shows a plain block. `npm run model:museum -- surfaces`
redraws the walls (copy the printed mean albedo into
`src/config/assets.config.js`). Both need Blender or `pip install bpy`, like the
light below. Re-bake afterwards: the objects cast baked shadows.

## 5. Baked global illumination

The museum's light is path traced offline with Blender Cycles and shipped as
lightmaps in `public/assets/baked/`. Every bake group has two layers the site
tints live, so the time of day and the film on screen still change the rooms:

- **A**: the museum's own fixtures (spots, coves, LEDs, lamps);
- **B**: daylight (sky + sunlight bounced indoors), or, for the cinema, the
  light of the big screen.

Re-bake after changing the floorplan, walls, furniture or lights, and bump
`shellVersion` in `src/config/gi.config.js` when the shell geometry changes (an
older bake is then ignored and the real-time GI takes over until you re-bake):

```bash
npm run bake:lightmaps
```

Quick preview:

```bash
npm run bake:lightmaps -- --samples=8 --resolution=1024
```

It needs Blender 4.2+ (`BLENDER_PATH` if it is installed somewhere unusual), or
no Blender at all: `pip install bpy`, then set `BPY_PYTHON` to that Python. The
command exports the shell, furniture and light rig, traces each light set,
denoises it (OIDN) and checks the result. `--resume` keeps passes already
traced; `--groups=cinema` bakes only some groups while testing (its manifest
then lists only those, so finish with a full run).

The Esc menu has a **Lighting: Baked GI / Real-Time** switch. Exposure of each
layer, white balance and light units are in `src/config/gi.config.js`.

### Small copies for a fast start

The museum opens from `public/assets/boot/`, small copies of the models, textures,
lightmaps and room reflections. After replacing an asset (the lightmap bake does the
first one by itself):

```bash
npm run assets:boot
```

After changing walls, lights or large furniture, photograph the room reflections of the
Lite preset again while the site runs (`npm run build`, then `npm start`; needs Playwright):

```bash
npm run bake:probes
```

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

- **B** frees the mouse: it stops turning the view and clicks on whatever is
  under it (`src/lib/freeCursor.js`); **B** or the pill at the top left goes back.
- **E** on a sofa or armchair sits down; **E**, **Space** or **WASD** stands
  back up. In the cinema auditorium, **← / →** change the
  film on the big screen (its light changes the whole room) and **Enter** opens
  the project.
- **C** crouches. **M** turns on sound: footsteps change between stone and
  rugs, leather creaks when you sit, the cinema hums and the courtyard
  carries wind, birdsong and the fountain.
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

Keys in 2D: `Ctrl/⌘ + K` command palette, `M`
sound, `← / →` browse case studies, `Esc` close.

Every timing, colour per mood and hover strength is in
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

### The lost stars

`src/data/stars.js` lists eight hidden stars with their hints in three
languages. In the museum a star is its `place` in meters and its `reach`; on
the 2D pages it is `<LostStar id="..." />` in the section where it hides.
Which ones a visitor has found is kept in their browser (`lost-stars`).

### The chapters

The 2D site is a voyage, one world per chapter. Between two chapters the
visitor walks, by scrolling, through a row of steel gates led by Zelli; the
next world is seen through the last gate, and the page changes when they step
through it. The shape, twist and bend of each walk are `gates` in
`src/config/crossing.config.js`. The order and names of the
chapters are `sections` in `src/config/portfolio2d.config.js`; the worlds
(place, size, colours of the sky and the page, ring of tiles) are `worlds` in
`src/config/voyage.config.js`.

| Chapter | World | What you can do |
|---|---|---|
| Home port | planet of layered earth | light its layers with the cursor |
| KyntusOS | planet of ledger rows | run the ETL on 10k–250k rows |
| K-Qualité | gas giant of layers | score a contract, see penalty / bonus |
| DiagBlood | world of blood cells | find compatible donors, watch the cold chain |
| SafeVision | an eye that follows you | take PPE off a worker and scan |
| Skills | a star | radar / cards / table of skills |
| 3D lab | the moon | orbit and restyle models |
| Journey | dunes at sunset | career cards |
| All projects | planet of books | filters, case studies, videos |
| Work with me | three small worlds | each door prefills the contact form |
| Contact | home, at night | contact form + FAQ, then the ship lands |

The words (hero statement, project stories, doors, FAQ, the phone's switches, the "Don't press"
lines) are in `src/data/chapterContent.js` — the doors and FAQ answers are
drafts, rewrite them. The demos are simulations; their numbers (volumes,
scoring rules, radius, scan time) are in `demos` in the config.

The top bar shows the route (one dot per world, click to fly there), ⌘K, sound,
**Don't press** (breaks the world into its tiles) and **Write to me**.
Clicking empty space sends a ring over the world's tiles. Pointing at a main
button opens a frame of stars around it (`data-bloom`), and "Fly to the
projects" also opens one small world per project; under a finger the stars
burst away.

### On a phone

The entrance is a door of layered earth, seen at night. The first time, a phone is asked there what the
site may use; **Open the door** switches it on in the same tap (browsers insist
on that), and the choice is remembered. **Phone effects**, at the foot of the
page, opens the same switches again.

| Switch | What it does | Where it works |
|---|---|---|
| Tilt and shake | leaning looks around and moves the light, shaking breaks the world apart | iPhone (it shows its own "allow motion" question, again after Safari is closed) and Android, on https only |
| Sound | steps, and a string plucked at every gate you walk through | everywhere; an iPhone on silent stays silent |
| Vibration | each gate, the opening door, a broken world | Android; iPhones do not let a page vibrate |
| Full motion | plays the voyage although Reduce Motion is on in the phone | shown only then |

A sideways swipe spins the world, no permission needed. The code is in
`src/portfolio2d/feel/` and `components/boarding/`, the numbers in
`src/config/feel.config.js`.

### What drives the motion

- **GSAP** (ScrollTrigger, Flip) — arrivals of the chapters, the pinned
  journey track, counters, filter animation.
- **Lenis** — smooth scroll, fed into ScrollTrigger.
- **The voyage** (`components/voyage/`) — one canvas for the whole page: a
  sky shader, one draw call of stars that stretch at speed, one ray-traced
  sphere per world on screen (its surface is a file in `surfaces/`) and a ring
  of instanced tiles. `crossing/` holds the gates and the opening onto the
  next world, `guide/` holds Zelli, `weather/` the small things that drift in the
  air of each world (`src/config/weather.config.js`). `Pilot.jsx` walks the camera, `useFrameBudget.js` lowers
  the resolution when a machine is slow. Without WebGL each chapter keeps the
  colours of its sky.
- **Headlines** use El Messiri. `components/type/LivingText.jsx` keeps their letters
  floating while they are on screen; `data-lay` on the title lets them fly in as it
  arrives (`motion/useSectionMotion.js`).

Everything honours `prefers-reduced-motion` (no smooth scroll, no pinning, no walk:
one world fades into the next). iPhones with **Settings → Accessibility → Motion →
Reduce Motion** on ask for this, so the page then says why it stands still and
offers **Play the voyage**; the choice is remembered (`MotionSwitch.jsx`, on a phone the
entrance door).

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
entry only needs `kind: 'glb'`, a `path` and a `height` in meters (plus `node`
for one of the objects in `career_objects.glb`).

### Where the code lives

```
src/portfolio2d/
  Portfolio2D.jsx            page composition
  sections/                  Hero, ProjectChapter, Level, Lab, Journey, Work, Doors, Contact
  components/
    animation/               Preloader (the entrance door), SmoothScroll, ArchIris
    boarding/                the switches a phone is offered at the door
    type/                    LivingText, the headlines
    voyage/                  the fixed 3D stage: camera path, sky, stars, worlds (surfaces/), tiles
    bloom/                   what opens around a button
    hud/                     the top bar, the route and Don't press
    demo/                    live project demos (ETL, quality, radar, vision)
    faq/                     FAQ accordion
    brand/                   Monogram, icons, LiveClock
    button/                  Magnetic, SegmentedControl, CvLink, PortalOrb
    card/                    WorkRow, JourneyCard, SkillLevelCard
    chart/                   RadarChart, LevelGauge, ProgressLadder
    table/                   SkillMatrixTable
    model3d/                 ModelLab, LabCanvas, models/, controls/
    navigation/              CommandPalette
    feedback/  form/  modal/  preview/
  feel/                      tilt, shake, vibration, the music of the walk
  motion/                    GSAP + Lenis setup, scroll bus, section motion hook
  hooks/  utils/
```

## 9. Zelli, the robot companion

A small ceramic robot with a fez follows every visitor. **R** (or the *Ask
Zelli* button) starts a conversation in English, French, Darija or Arabic. It
answers questions, walks visitors to an exhibit or a room, starts the tour,
opens the map or your CV, changes the light, takes website orders (simple,
dynamic, online shop, enterprise) and hands over a sheet of paper whose text it
sends to you.

At the door it asks what brings the visitor (a website, the museum and your
career, or your projects), in the language chosen on the plaque, and then leads
the way: it flies ahead, waits, calls whoever stays behind, and says a few words
at every stop. With the sound on it speaks in its own robot voice, made in the
browser (`src/lib/robot/speech`); no text leaves the browser for that.

It works without any setup: answers then come from its own notebook (about 90
subjects and 30 technologies, in four languages) and your data
(`museumContent.js`), and a letter opens in the visitor's mail app, addressed
to `IDENTITY.email`. **Replace that placeholder address first.**

To let it answer freely and deliver letters by itself, add these in Vercel
(Project → Settings → Environment Variables), then redeploy. Locally they go in
`.env.local`, which git ignores. Never put a key in the code.

| Variable | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Lets Claude write the answers. Create it at https://platform.claude.com and set a monthly spend limit there. |
| `ROBOT_MODEL` | Optional. Another Claude model ID than the default in `src/config/server.config.js`. |
| `RESEND_API_KEY` | Sends the letters by email (https://resend.com). |
| `CONTACT_TO` | The inbox that receives the letters. |
| `CONTACT_FROM` | Optional. A sender on a domain you verified at Resend. Without it, Resend only delivers to the address of your own Resend account. |

GitHub Pages has no server, so there the robot always uses the setup-free mode.

| File | What it controls |
|---|---|
| `src/data/robot/persona.js` | Its name and the names of the rooms |
| `src/data/robot/lines.js` | Greeting, the question at the door, one line per room, suggested questions, in three languages |
| `src/data/robot/routes.js` | The two walks it proposes at the door, stop by stop |
| `src/data/robot/stops.js` | What it says at every stop |
| `src/data/robot/guide.js` | What it says on the way ("L7e9! Wa aji aji!") |
| `src/data/ui/*.js` | Every word of the museum interface, in Darija, French and English |
| `src/data/robot/services.js` | The four kinds of website and their options |
| `src/data/robot/knowledge/*.js` | Its notebook: one entry per subject, with the words that lead to it and the answer in four languages. The same entries teach Claude when a key is set |
| `src/data/robot/deeds.js` | The buttons under its answers, in four languages |
| `src/config/robot.config.js` | Size, colours, distance it keeps, bubble, limits |
