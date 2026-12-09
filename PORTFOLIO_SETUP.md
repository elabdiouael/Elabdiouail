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
| `src/data/cv.js` | `PROFILE` (name, title, summary, email, GitHub, LinkedIn), `TIMELINE` (career/education plaques on the Wing A wall, left → right), `SKILL_PILLARS` (illuminated pedestal) |
| `src/data/exhibits.js` | One object per project: `title`, `subtitle`, `year`, `role`, `techStack[]`, `highlights[]`, `videoUrl`, `posterUrl`, `liveUrl`, `githubUrl`, `accentColor`, `slats` (oak slat backdrop) and the wall placement (`screenMount(wall, along, side)`) |

Adding a project = adding one object to `PROJECT_EXHIBITS`. It automatically
gets a screen, plaque, track spotlight, focus target, tour stop, theater modal
and a card in the classic view. The lounge's west wall (`loungeWest`,
`side` 1, `along` ≈ −3.2) is still free for a 7th screen.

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

## 5. Tuning

All numbers live in `src/config/`: floorplan (`museum.config.js`), lights
(`lighting.config.js`), materials and post-processing (`scene.config.js`),
quality presets (`quality.config.js`), furniture (`furniture.config.js`),
sky/wind/sound (`atmosphere.config.js`), movement (`player.config.js`) and
keys/video proximity (`interaction.config.js`).
