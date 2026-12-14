/**
 * The 2D Architectural Portfolio (src/portfolio2d): mode routing, mood tokens,
 * motion timings, hover strengths, zellige geometry and the WebGL accents.
 * Every tunable lives here so the whole site can be re-tuned from one file.
 */
export const PORTFOLIO2D_CONFIG = {
  /** Mode routing: `?mode=2d|3d`, `?exhibit=<id>`; narrow / touch screens open in 2D. */
  routing: { modeParam: 'mode', exhibitParam: 'exhibit', narrowMaxWidth: 900 },

  /** Section ids, compass labels and the scroll order. */
  sections: [
    { id: 'atrium', label: 'Atrium' },
    { id: 'about', label: 'About' },
    { id: 'exhibits', label: 'Exhibits' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  /**
   * Mood tokens written as CSS custom properties on the 2D root, cross-faded
   * by a CSS transition (synced with the museum's L key through useMoodStore).
   */
  moods: {
    morning: {
      '--p2-bg': '#f4f1ea', '--p2-bg-deep': '#ebe5d8', '--p2-surface': '#fcfbf8',
      '--p2-glass': 'rgba(252, 251, 248, 0.82)', '--p2-ink': '#17191c', '--p2-ink-2': '#4a5058',
      '--p2-ink-3': '#737a84', '--p2-line': 'rgba(23, 25, 28, 0.12)', '--p2-line-strong': 'rgba(23, 25, 28, 0.26)',
      '--p2-blue': '#1e3a8a', '--p2-emerald': '#047857', '--p2-brass': '#b8935a',
      '--p2-glow': 'rgba(30, 58, 138, 0.16)', '--p2-shadow': '0 24px 60px rgba(20, 23, 28, 0.09)',
      '--p2-on-accent': '#fcfbf8',
    },
    golden: {
      '--p2-bg': '#f3eadb', '--p2-bg-deep': '#eadcc4', '--p2-surface': '#fbf5ea',
      '--p2-glass': 'rgba(251, 245, 234, 0.8)', '--p2-ink': '#1d1914', '--p2-ink-2': '#54493c',
      '--p2-ink-3': '#81725f', '--p2-line': 'rgba(60, 40, 20, 0.14)', '--p2-line-strong': 'rgba(60, 40, 20, 0.28)',
      '--p2-blue': '#1e3a8a', '--p2-emerald': '#0f6b4f', '--p2-brass': '#b8823f',
      '--p2-glow': 'rgba(196, 140, 66, 0.22)', '--p2-shadow': '0 24px 60px rgba(90, 58, 20, 0.13)',
      '--p2-on-accent': '#fbf5ea',
    },
    night: {
      '--p2-bg': '#121316', '--p2-bg-deep': '#0d0e10', '--p2-surface': '#1b1d22',
      '--p2-glass': 'rgba(27, 29, 34, 0.78)', '--p2-ink': '#ede7dc', '--p2-ink-2': '#b9b1a4',
      '--p2-ink-3': '#8a8378', '--p2-line': 'rgba(237, 231, 220, 0.12)', '--p2-line-strong': 'rgba(237, 231, 220, 0.26)',
      '--p2-blue': '#8ea6ec', '--p2-emerald': '#3cb98f', '--p2-brass': '#dfb466',
      '--p2-glow': 'rgba(223, 180, 102, 0.2)', '--p2-shadow': '0 24px 70px rgba(0, 0, 0, 0.45)',
      '--p2-on-accent': '#121316',
    },
  },

  /** Motion (ms unless noted). */
  motion: {
    entranceMs: 650, entranceSessionKey: 'p2-entrance-seen',
    wipeMs: 720, revealThreshold: 0.14,
    paletteHotkey: 'k', toastMs: 2200, decodeMs: 360, decodeGlyphs: '◇◆✦✧+×/\\|=#',
  },

  /** Hover strengths. */
  hover: {
    magnetStrength: 0.32,
    tiltMaxDeg: 7, tiltPerspective: 1000,
    cursorLerp: 0.18,
    previewDelayMs: 140,
  },

  /** Parametric zellige geometry (unit circle, SVG / canvas / extrusion). */
  zellige: {
    khatamPoints: 8, sixteenInner: 0.78,
    friezeTile: 28, sebkaCell: 46, strokeWidth: 1,
  },

  /** Qaws (horseshoe arch) clip-path: spring height (fraction of height) and segment count. */
  arch: { spring: 0.42, segments: 28 },

  /** Hero telemetry. */
  telemetry: { coords: '34.68°N · 1.91°W', timeZone: 'Africa/Casablanca' },

  /** About section metrics (count up on reveal). */
  metrics: [
    { value: 100, suffix: 'k+', label: 'records per ETL run' },
    { value: 7, suffix: '+', label: 'production platforms' },
    { value: 70, suffix: '', label: 'table clinic migration' },
    { value: 6, suffix: '', label: 'flagship exhibits' },
  ],

  /** Timeline filter tabs → CAREER `kind` values. */
  /** Horizontal cinema track (Projects → "Track" view). */
  track: { maxSkewDeg: 4, skewPerPx: 0.12, skewDamp: 0.18, cardWidth: 'min(78vw, 520px)' },

  /**
   * Skills bento: centre of each pillar card in a 0–100 box (desktop layout:
   * wide / narrow over narrow / wide) and which pillars are wired together.
   */
  skills: {
    nodes: [[33, 25], [83, 25], [17, 75], [67, 75]],
    links: [[0, 1], [0, 2], [0, 3], [1, 3], [2, 3]],
  },

  /** Contact form (mailto fallback — no backend). */
  contact: { nameMin: 2, messageMin: 20, messageMax: 2000, subjectPrefix: 'Portfolio — ' },

  timelineFilters: {
    All: null,
    Experience: ['Experience', 'Current', 'Internship', 'Milestone'],
    Education: ['Education'],
  },

  /** Lightweight 2D WebGL accents (paused off-screen). */
  webgl: {
    maxDpr: 1.5,
    hero: {
      tiles: 16, ringRadius: 1.32, ringTube: 0.012, bevel: 0.035, depth: 0.09,
      tiltMax: 0.35, damp: 4, spin: 0.08, fov: 34, cameraZ: 5.2,
      colors: { blue: '#1e3a8a', emerald: '#047857', travertine: '#f1ebe0', brass: '#b8935a' },
      brassGlow: { morning: 0, golden: 0.12, night: 0.55 },
      envIntensity: { morning: 1.0, golden: 1.1, night: 0.45 },
    },
    relief: { cols: 36, rows: 6, tile: 0.22, gap: 0.018, waveHeight: 0.07, radius: 1.1, damp: 6 },
    artifact: { slot: 'bust', height: 1.6, spinPerScroll: 3.2, idleSpin: 0.12 },
  },
};
