import { publicUrl } from '@/config/site.config';
/**
 * The 2D Architectural Portfolio (src/portfolio2d): mode routing, mood tokens,
 * motion timings, hover strengths, zellige geometry and the WebGL accents.
 * Every tunable lives here so the whole site can be re-tuned from one file.
 */
export const PORTFOLIO2D_CONFIG = {
  /**
   * Mode routing: `?mode=2d|3d`, `?exhibit=<id>`. With default2D the site
   * opens on the 2D portfolio (the 3D museum is one click away or `?mode=3d`);
   * otherwise only touch / narrow screens start in 2D.
   */
  routing: { modeParam: 'mode', exhibitParam: 'exhibit', narrowMaxWidth: 900, default2D: true },

  /**
   * Sections in scroll order. `formation` = what the 3D zellige swarm becomes
   * while this section is on screen (see stage.formations). `nav: false` keeps
   * a section out of the navbar / compass rail.
   */
  sections: [
    { id: 'atrium', label: 'Atrium', formation: 'rosette' },
    { id: 'manifesto', label: 'Manifesto', formation: 'storm', nav: false },
    { id: 'about', label: 'About', formation: 'sphere' },
    { id: 'skills', label: 'Skills', formation: 'sphere' },
    { id: 'level', label: 'Level', formation: 'helix' },
    { id: 'lab', label: '3D Lab', formation: 'floor' },
    { id: 'timeline', label: 'Journey', formation: 'helix' },
    { id: 'exhibits', label: 'Work', formation: 'floor' },
    { id: 'contact', label: 'Contact', formation: 'storm' },
    { id: 'finale', label: 'Museum portal', formation: 'word', nav: false },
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
      '--p2-red': '#b3202a', '--p2-green': '#0a6b3b', '--p2-brass': '#b8935a',
      '--p2-glow': 'rgba(179, 32, 42, 0.16)', '--p2-shadow': '0 24px 60px rgba(20, 23, 28, 0.09)',
      '--p2-on-accent': '#fcfbf8',
    },
    golden: {
      '--p2-bg': '#f3eadb', '--p2-bg-deep': '#eadcc4', '--p2-surface': '#fbf5ea',
      '--p2-glass': 'rgba(251, 245, 234, 0.8)', '--p2-ink': '#1d1914', '--p2-ink-2': '#54493c',
      '--p2-ink-3': '#81725f', '--p2-line': 'rgba(60, 40, 20, 0.14)', '--p2-line-strong': 'rgba(60, 40, 20, 0.28)',
      '--p2-red': '#b02a22', '--p2-green': '#14623a', '--p2-brass': '#b8823f',
      '--p2-glow': 'rgba(196, 140, 66, 0.22)', '--p2-shadow': '0 24px 60px rgba(90, 58, 20, 0.13)',
      '--p2-on-accent': '#fbf5ea',
    },
    night: {
      '--p2-bg': '#121316', '--p2-bg-deep': '#0d0e10', '--p2-surface': '#1b1d22',
      '--p2-glass': 'rgba(27, 29, 34, 0.78)', '--p2-ink': '#ede7dc', '--p2-ink-2': '#b9b1a4',
      '--p2-ink-3': '#8a8378', '--p2-line': 'rgba(237, 231, 220, 0.12)', '--p2-line-strong': 'rgba(237, 231, 220, 0.26)',
      '--p2-red': '#ec5b5f', '--p2-green': '#3fc47f', '--p2-brass': '#dfb466',
      '--p2-glow': 'rgba(223, 180, 102, 0.2)', '--p2-shadow': '0 24px 70px rgba(0, 0, 0, 0.45)',
      '--p2-on-accent': '#121316',
    },
  },

  /** Accent per skill pillar (red, green, brass, deep red) — also flashed on the 3D swarm. */
  skillAccents: ['#b3202a', '#0a6b3b', '#c08a45', '#7a1f24'],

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
    { value: 6, suffix: '', label: 'flagship projects' },
  ],

  /** Level section: radar web, arc gauges, how many skills the radar shows in "All". */
  level: {
    radar: { size: 420, radius: 150, rings: 4, labelAt: 120, morphSec: 1.2 },
    gauge: { sweepDeg: 270, fillSec: 1.8 },
    radarTopN: 8,
    views: [
      { value: 'radar', label: 'Radar' },
      { value: 'cards', label: 'Cards' },
      { value: 'table', label: 'Table' },
    ],
  },

  /**
   * 3D Lab: models the visitor can orbit, recolor, explode and photograph.
   * `kind` picks the renderer; GLB paths come from the museum's Poly Haven set.
   */
  lab: {
    models: [
      { id: 'core', label: 'Engineering Core', note: 'Hover a layer: the stack I ship with', kind: 'core' },
      { id: 'medallion', label: 'Zellige Medallion', note: 'Hand-cut khatam rings, glazed', kind: 'medallion' },
      { id: 'bust', label: 'Marble Bust', note: 'Scanned asset from the museum lobby', kind: 'glb', path: publicUrl('/assets/models/marble_bust_01.glb'), height: 2.2 },
      { id: 'vase', label: 'Ceramic Vase', note: 'Scanned asset from the museum nook', kind: 'glb', path: publicUrl('/assets/models/ceramic_vase_03.glb'), height: 2 },
    ],
    swatches: [
      { id: 'original', label: 'Original', color: null },
      { id: 'red', label: 'Majorelle red', color: '#b3202a' },
      { id: 'green', label: 'Zellige green', color: '#0a6b3b' },
      { id: 'brass', label: 'Brass', color: '#c39a5a' },
      { id: 'travertine', label: 'Travertine', color: '#e9e1d2' },
      { id: 'ink', label: 'Basalt', color: '#24262b' },
    ],
    finishes: {
      glaze: { label: 'Glaze', roughness: 0.14, metalness: 0, clearcoat: 1 },
      matte: { label: 'Matte', roughness: 0.85, metalness: 0, clearcoat: 0 },
      metal: { label: 'Metal', roughness: 0.28, metalness: 1, clearcoat: 0.3 },
    },
    /** The core's layers, bottom → top, with the tech each one stands for. */
    coreLayers: [
      { label: 'Linux · Docker', detail: 'Containers, hosts, Jenkins pipelines' },
      { label: 'PostgreSQL · PostGIS', detail: 'Schemas built for 100k+ row ETL runs' },
      { label: 'Spring Boot · FastAPI', detail: 'Domain services, billing engines, ML APIs' },
      { label: 'Next.js · React', detail: 'Interfaces people actually want to touch' },
      { label: 'Three.js · GLSL', detail: 'Real-time 3D, like this lab' },
    ],
    camera: { fov: 35, position: [4.2, 2.4, 6.2] },
    orbit: { minDistance: 3.6, maxDistance: 11, damping: 0.08, autoRotateSpeed: 1.4 },
    explodeDamp: 5,
    lightDefaultDeg: 40,
    /** Base glazes of the built-in models (the swatches recolor the main shell only). */
    modelColors: {
      coreShell: '#2a2c31',
      ledGreen: '#0a6b3b',
      ledGreenGlow: '#1fbf6a',
      ledRed: '#b3202a',
      ledRedGlow: '#ff3b3f',
      coreSpine: '#b3202a',
      coreSpineGlow: '#e02a30',
      medallionGlaze: '#b3202a',
      medallionStone: '#e9e1d2',
      medallionAccent: '#0a6b3b',
      medallionBrass: '#c39a5a',
    },
    maxDpr: 1.5,
  },

  /** 2D accents alternate Moroccan red and green unless a project sets its own. */
  workAccents: ['#b3202a', '#0a6b3b'],

  /** Contact form (mailto fallback — no backend). */
  contact: { nameMin: 2, messageMin: 20, messageMax: 2000, subjectPrefix: 'Portfolio — ' },

  /** Intro preloader: minimum on-screen time, hard cap if the stage is slow. */
  intro: { minMs: 1300, maxMs: 4200, sessionKey: 'p2-intro-seen', repeatMinMs: 450 },

  /** Lenis smooth scroll (disabled under prefers-reduced-motion). */
  scroll: { lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.4 },

  /** Manifesto: words light up as they scroll past; `*word*` = accent serif. */
  manifesto:
    'I build *systems* that swallow a hundred thousand rows before breakfast — and *interfaces* people actually want to touch. From the PostgreSQL schema to the last *pixel*, one engineer, one standard: it has to be *solid*, and it has to feel *alive*.',

  /** Infinite marquees (px / s; scroll velocity adds a boost). */
  marquee: { speed: 60, velocityBoost: 0.9, maxBoost: 6 },

  /** Pinned horizontal journey (timeline). */
  journey: { cardWidthVw: 42, mobileCardWidthVw: 82, gapPx: 32 },

  /** Work list: cursor-following preview card. */
  work: { previewLerp: 0.14, maxTiltDeg: 10, tiltPerPx: 0.06 },

  /**
   * Fixed full-screen 3D stage behind the whole site: a domain-warped
   * background shader and a swarm of glazed zellige tiles that morphs between
   * formations as you scroll and parts around the cursor.
   */
  stage: {
    maxDpr: 1.5,
    /** Sections where the swarm plays at full strength; elsewhere it steps back behind the copy. */
    vividSections: ['atrium', 'manifesto', 'finale'],
    camera: { fov: 35, z: 11, parallax: 0.45 },
    tiles: { desktop: 520, mobile: 260, starShare: 0.34, size: 0.2, depth: 0.055 },
    morph: { scrub: 1.1, staggerPerTile: 0.35 },
    pointer: { radius: 1.6, push: 1.5, damp: 6 },
    spin: { velocityK: 0.004, decay: 3 },
    formations: {
      rosette: { radius: 2.1, rings: 11, dome: 0.16, petal: 0.13, spin: 0.06, x: 3.4, y: 0.35, mobileY: 1.1, mobileScale: 0.55 },
      /** Sways (swing radians, speed) instead of spinning so tiles never sweep into the lens. */
      storm: { radius: 7.2, depth: 5, swing: 0.28, swingSpeed: 0.22 },
      sphere: { radius: 2.35, spin: 0.22, x: 3.1, mobileX: 0, mobileScale: 0.7 },
      helix: { length: 15, radius: 1.6, turns: 4.5, spin: 0.18 },
      /** Finale (above the museum portal): the tiles spell a word ("salam" = hello / peace). */
      word: {
        text: 'SALAM',
        width: 8.2,
        y: 2.05,
        mobileY: 1.9,
        mobileScale: 0.36,
        jitter: 0.08,
        tilt: 0.12,
        sway: 0.35,
        sample: { font: '900 200px "Arial Black", "Helvetica Neue", Arial, sans-serif', canvasWidth: 1200, canvasHeight: 300, alphaCut: 128, minStep: 4 },
      },
      floor: { cols: 26, spacing: 0.52, y: -3.1, tilt: 0.38, wave: 0.28, speed: 0.6 },
    },
    /** Tile palettes per mood: [red, green, travertine, brass, ink] weights → colors. */
    palettes: {
      morning: { colors: ['#b3202a', '#0a6b3b', '#efe9dd', '#b8935a', '#3a1c1c'], weights: [0.32, 0.28, 0.2, 0.12, 0.08] },
      golden: { colors: ['#b02a22', '#14623a', '#f3e6cf', '#c08a45', '#3a2c1f'], weights: [0.3, 0.26, 0.2, 0.16, 0.08] },
      night: { colors: ['#d63a3f', '#1f9a5c', '#d8cfbf', '#dfb466', '#1b1d22'], weights: [0.3, 0.28, 0.12, 0.2, 0.1] },
    },
    envIntensity: { morning: 0.9, golden: 1.0, night: 0.55 },
    keyLight: { morning: 2.2, golden: 2.4, night: 0.9 },
    pointerLight: { color: '#ffcf8a', intensity: { morning: 6, golden: 8, night: 14 } },
    /** Background shader: lattice reveal radius around the cursor, grain amount. */
    background: { latticeScale: 7.5, latticeReveal: 0.22, latticeBase: 0.035, grain: 0.035, warp: 1.6 },
  },
};
