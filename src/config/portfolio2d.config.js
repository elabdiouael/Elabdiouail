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
   * Chapters in scroll order. `formation` = the sculpture the shard field
   * rebuilds into while this chapter is on screen (see shards.formations),
   * `persona` lights one of the three bars in the HUD, `verb` is what the
   * cursor says over empty space, `title` is the HUD caption.
   */
  sections: [
    { id: 'atrium', label: 'Atrium', title: 'Hello', formation: 'armillary', persona: 'all', verb: 'DISTURB' },
    { id: 'kyntus', label: 'KyntusOS', title: 'The ledger', formation: 'ledger', persona: 'architect', verb: 'FASTER' },
    { id: 'kqualite', label: 'K-Qualité', title: 'The gauge', formation: 'gauge', persona: 'analyst', verb: 'MEASURE' },
    { id: 'diagblood', label: 'DiagBlood', title: 'The radar', formation: 'radar', persona: 'architect', verb: 'PULSE' },
    { id: 'safevision', label: 'SafeVision', title: 'The eye', formation: 'iris', persona: 'analyst', verb: 'SCAN' },
    { id: 'level', label: 'Level', title: 'The orbit', formation: 'galaxy', persona: 'all', verb: 'ORBIT' },
    { id: 'lab', label: '3D Lab', title: 'The workbench', formation: 'scatter', persona: 'artisan', verb: 'PLAY' },
    { id: 'timeline', label: 'Journey', title: 'The path', formation: 'helix', persona: 'all', verb: 'TRAVEL' },
    { id: 'exhibits', label: 'All work', title: 'The archive', formation: 'archive', persona: 'artisan', verb: 'BROWSE' },
    { id: 'doors', label: 'Three doors', title: 'Pick a door', formation: 'arches', persona: 'all', verb: 'KNOCK' },
    { id: 'contact', label: 'Contact', title: 'In sync', formation: 'braid', persona: 'all', verb: 'WRITE' },
  ],

  /** The three disciplines shown as bars in the HUD (and the hero's three rings). */
  personas: {
    architect: { label: 'The Architect', color: '#e0474c', note: 'systems · data · billing' },
    artisan: { label: 'The Artisan', color: '#3fc47f', note: 'interfaces · 3D · motion' },
    analyst: { label: 'The Analyst', color: '#dfb466', note: 'AI · vision · metrics' },
  },

  /** The 2D site always uses this dark cinema palette (the 3D museum keeps its own moods). */
  theme: 'cinema',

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
    cinema: {
      '--p2-bg': '#08080a', '--p2-bg-deep': '#040405', '--p2-surface': '#141418',
      '--p2-glass': 'rgba(16, 16, 20, 0.56)', '--p2-ink': '#f1ece3', '--p2-ink-2': '#b8b0a3',
      '--p2-ink-3': '#7f786e', '--p2-line': 'rgba(241, 236, 227, 0.1)', '--p2-line-strong': 'rgba(241, 236, 227, 0.24)',
      '--p2-red': '#e0474c', '--p2-green': '#3fc47f', '--p2-brass': '#dfb466',
      '--p2-glow': 'rgba(224, 71, 76, 0.22)', '--p2-shadow': '0 30px 80px rgba(0, 0, 0, 0.6)',
      '--p2-on-accent': '#08080a',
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

  /** 2D accents alternate Moroccan red and green unless a project sets its own. */
  workAccents: ['#b3202a', '#0a6b3b'],

  /** Contact form (mailto fallback — no backend). */
  contact: { nameMin: 2, messageMin: 20, messageMax: 2000, subjectPrefix: 'Portfolio — ' },

  /** Intro preloader: minimum on-screen time, hard cap if the stage is slow. */
  intro: { minMs: 1300, maxMs: 4200, sessionKey: 'p2-intro-seen', repeatMinMs: 450 },

  /** Lenis smooth scroll (disabled under prefers-reduced-motion). */
  scroll: { lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.4 },

  /** Infinite marquees (px / s; scroll velocity adds a boost). */
  marquee: { speed: 60, velocityBoost: 0.9, maxBoost: 6 },

  /** Pinned horizontal journey (timeline). */
  journey: { cardWidthVw: 42, mobileCardWidthVw: 82, gapPx: 32 },

  /** Work list: cursor-following preview card. */
  work: { previewLerp: 0.14, maxTiltDeg: 10, tiltPerPx: 0.06 },

  /**
   * Live demos in the project chapters (all simulated client-side; the rules
   * mirror the real projects). Durations in ms, money in MAD.
   */
  demos: {
    etl: {
      rows: { min: 10000, max: 250000, step: 10000, initial: 100000 },
      dirty: { min: 0, max: 20, step: 1, initial: 4 },
      stages: ['Extract', 'Validate', 'Reconcile', 'Bill'],
      msPerStage: 900, rowsPerInvoice: 400, madPerRow: 3.2,
    },
    quality: {
      sla: { min: 80, max: 100, step: 0.5, initial: 96 },
      incidents: { min: 0, max: 40, step: 1, initial: 6 },
      response: { min: 1, max: 48, step: 1, initial: 8 },
      value: { min: 50, max: 2000, step: 50, initial: 600 },
      weights: { sla: 50, incidents: 25, response: 25 }, incidentCost: 0.8,
      penaltyBelow: 60, penaltyRate: 0.5, penaltyCap: 15,
      bonusAbove: 85, bonusRate: 0.4, bonusCap: 5,
    },
    radar: {
      radius: { min: 2, max: 25, step: 1, initial: 10 },
      donors: 26, maxKm: 25, listSize: 4, kmPerMin: 0.6,
      fridges: ['Ward A', 'Ward B', 'Mobile unit'], tempSafe: [2, 6], tickMs: 1100, drift: 0.55,
    },
    vision: {
      gear: ['helmet', 'vest', 'gloves', 'goggles'],
      scanMs: 1500, badge: 'KY-0427',
    },
  },

  /**
   * GPU shard field behind the whole site: thousands of thin glowing shards
   * that rebuild into a different sculpture per chapter (shardFormations.js).
   * `place` = where the sculpture sits (x to the left of the right-hand panel
   * on wide screens; mobile* = portrait screens). `spin` = per part
   * [axisX, axisY, axisZ, radians per second].
   */
  shards: {
    count: { desktop: 4000, mobile: 1500 },
    size: { width: 0.014, length: 0.15, depth: 0.004 },
    palette: ['#e0474c', '#3fc47f', '#dfb466', '#efe6d6'],
    glow: { desktop: 0.62, mobile: 0.5 },
    morph: { stagger: 0.45, fly: 1.6 },
    pointer: { radius: 1.25, push: 0.9, damp: 8 },
    chaosDamp: 2.6,
    formations: {
      armillary: {
        radius: 2.25, core: 0.62, ringColors: [0, 1, 2],
        normals: [[0.15, 1, 0.25], [1, 0.2, 0.35], [0.35, -0.5, 1]],
        spin: [[0.15, 1, 0.25, 0.32], [1, 0.2, 0.35, -0.26], [0.35, -0.5, 1, 0.2], [0, 1, 0, 0.12]],
        place: { x: 2.7, y: 0.1, mobileY: 1.3, mobileScale: 0.68 },
      },
      ledger: {
        heights: [1.4, 2.2, 1.7, 3.1, 2.6, 3.9, 3.3, 4.6], spacing: 0.52, base: 2.1, depth: 0.5,
        streamRadius: 0.55, streamTop: 3.2, turns: 3,
        spin: [[0, 1, 0, 0.12], [0, 1, 0, 0.9]],
        place: { x: 0.3, y: -0.2, z: -2, scale: 0.85, mobileY: 1.2, mobileScale: 0.5 },
      },
      gauge: {
        radius: 2.2, band: 0.3, start: Math.PI * 1.25, sweep: Math.PI * 1.5, needle: Math.PI * 0.62,
        spin: [[0, 0, 1, 0.04], [0, 0, 1, -0.3], [0, 0, 1, 0]],
        place: { x: 0.3, y: 0, z: -2, scale: 0.95, mobileY: 1.3, mobileScale: 0.6 },
      },
      radar: {
        radius: 2.4, rings: 4, sweepWidth: 0.9, blips: 9,
        spin: [[0, 0, 1, 0.05], [0, 0, 1, -1.1], [0, 0, 1, 0.05]],
        place: { x: 0.3, y: 0, z: -2, scale: 0.95, mobileY: 1.3, mobileScale: 0.58 },
      },
      iris: {
        inner: 0.55, outer: 2.2,
        spin: [[0, 0, 1, 0.08], [0, 0, 1, -0.25], [0, 0, 1, 0.6]],
        place: { x: 0.3, y: 0, z: -2, scale: 0.95, mobileY: 1.3, mobileScale: 0.6 },
      },
      galaxy: {
        radius: 3.2, arms: 3, twist: 1.6,
        spin: [[0.2, 0.3, 1, 0.12]],
        place: { x: 3.2, y: 0.2, z: -1, mobileY: 1.4, mobileScale: 0.6 },
      },
      scatter: { radius: 5.5, depth: 2.5, spin: [[0, 1, 0.1, 0.03]], place: {} },
      helix: {
        length: 15, radius: 1.5, turns: 4.5,
        spin: [[1, 0, 0, 0.25], [1, 0, 0, 0.25]],
        place: { y: -2.4, z: -1.5, mobileY: -3.2, mobileScale: 0.7 },
      },
      archive: {
        builder: 'ledger',
        heights: [2.4, 3.2, 2.1, 3.8, 2.9, 3.4, 2.6, 4.1, 3.1, 2.2, 3.6, 2.8], spacing: 0.7, base: 2.4, depth: 1.2,
        streamRadius: 0.4, streamTop: 3.4, turns: 2,
        spin: [[0, 1, 0, 0.05], [0, 1, 0, 0.5]],
        place: { x: 0, y: -0.4, z: -4, scale: 1.2, mobileScale: 0.6 },
      },
      arches: {
        gap: 2.6, radius: 0.95, spring: 0.9, height: 2.6, band: 0.08,
        arcFrom: -0.55, arcTo: Math.PI + 0.55, colors: [0, 2, 1],
        spin: [[0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0]],
        place: { y: 0.4, z: -2.5, scale: 1.15, mobileY: 1.6, mobileScale: 0.55 },
      },
      braid: {
        radius: 2.3, tube: 0.34, twists: 7, colors: [0, 1, 2],
        spin: [[0, 0, 1, 0.14], [0, 0, 1, 0.14], [0, 0, 1, 0.14]],
        place: { x: 0.4, y: 0, z: -3, scale: 1.1, mobileY: 1.4, mobileScale: 0.6 },
      },
    },
  },

  /**
   * Fixed full-screen 3D stage behind the whole site: camera, and the
   * domain-warped background shader behind the shard field.
   */
  stage: {
    maxDpr: 1.5,
    /** Sections where the swarm plays at full strength; elsewhere it steps back behind the copy. */
    vividSections: ['atrium', 'manifesto', 'finale'],
    camera: { fov: 35, z: 11, parallax: 0.45 },
    morph: { scrub: 1.1 },
    /** Background shader: lattice reveal radius around the cursor, resting lattice, grain, color wash. */
    background: { latticeScale: 7.5, latticeReveal: 0.2, latticeBase: 0.008, grain: 0.018, warp: 1.6, wash: 0.07 },
  },
};
