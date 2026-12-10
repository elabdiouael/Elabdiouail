import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { facingNormal } from '@/data/placements';
import { drawFallbackScreen } from '@/scene/exhibits/fallbackScreenCanvas';

/**
 * Video exhibition engine (framework-free).
 * - One entry per project screen: animated canvas preview first, swapped to a
 *   THREE.VideoTexture once the MP4 exists (HEAD probe) and has decoded a frame.
 * - Smart proximity playback: only the N closest screens that are within range,
 *   in front of the camera and facing it play / animate; everything else pauses.
 */
const entries = new Map();
const probes = new Map();
const scratch = { forward: new THREE.Vector3(), toScreen: new THREE.Vector3() };
let elapsedSinceCheck = Infinity;
const RELEASE_GRACE_MS = 1500;

export function probeVideo(url) {
  if (!url) return Promise.resolve(false);
  if (!probes.has(url)) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => ctrl?.abort(), INTERACTION_CONFIG.video.probeTimeoutMs);
    probes.set(
      url,
      fetch(url, { method: 'HEAD', signal: ctrl?.signal })
        .then((r) => r.ok && (r.headers.get('content-type') || '').startsWith('video/'))
        .catch(() => false)
        .finally(() => clearTimeout(timer))
    );
  }
  return probes.get(url);
}

function notify(entry) {
  entry.listeners.forEach((cb) => cb());
}

function createEntry(exhibit) {
  const { width, height } = SCENE_CONFIG.station.canvas;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFallbackScreen(ctx, width, height, exhibit, 0);
  const canvasTexture = new THREE.CanvasTexture(canvas);
  canvasTexture.colorSpace = THREE.SRGBColorSpace;
  return {
    exhibit, ctx, canvasTexture, texture: canvasTexture, video: null, hasVideo: null,
    active: false, drawClock: 0, time: 0, refs: 0, listeners: new Set(),
    position: new THREE.Vector3(...exhibit.position),
    normal: new THREE.Vector3(...facingNormal(exhibit.rotation)),
  };
}

function attachVideo(entry) {
  const video = document.createElement('video');
  Object.assign(video, { muted: true, defaultMuted: true, loop: true, playsInline: true, preload: 'auto' });
  video.crossOrigin = 'anonymous';
  video.addEventListener('loadeddata', () => {
    const tex = new THREE.VideoTexture(video);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    entry.texture = tex;
    notify(entry);
    if (entry.active) video.play().catch(() => {});
  }, { once: true });
  video.addEventListener('error', () => { entry.hasVideo = false; }, { once: true });
  video.src = entry.exhibit.videoUrl;
  entry.video = video;
}

function setActive(entry, active) {
  if (entry.active === active) return;
  entry.active = active;
  if (!active) {
    entry.video?.pause();
    return;
  }
  if (entry.hasVideo === null) {
    entry.hasVideo = 'probing';
    probeVideo(entry.exhibit.videoUrl).then((ok) => {
      entry.hasVideo = ok;
      if (ok && !entry.video) attachVideo(entry);
    });
  } else if (entry.video && entry.texture !== entry.canvasTexture) {
    entry.video.play().catch(() => {});
  }
}

/** Creates the screen entry on first use (idempotent, safe to call during render). */
export function ensureScreen(exhibit) {
  if (!entries.has(exhibit.id)) entries.set(exhibit.id, createEntry(exhibit));
  return entries.get(exhibit.id);
}

export function retainScreen(exhibit) {
  ensureScreen(exhibit).refs += 1;
}

/** Deferred release so StrictMode double effects / quick remounts never hit a freed screen. */
export function releaseScreen(id) {
  const entry = entries.get(id);
  if (!entry) return;
  entry.refs -= 1;
  setTimeout(() => {
    if (entry.refs <= 0 && entries.get(id) === entry) disposeEntry(id, entry);
  }, RELEASE_GRACE_MS);
}

function disposeEntry(id, entry) {
  if (entry.video) {
    entry.video.pause();
    entry.video.removeAttribute('src');
    entry.video.load();
  }
  if (entry.texture !== entry.canvasTexture) entry.texture.dispose();
  entry.canvasTexture.dispose();
  entries.delete(id);
}

export function subscribeScreen(id, cb) {
  const entry = entries.get(id);
  entry?.listeners.add(cb);
  return () => entry?.listeners.delete(cb);
}

export const getScreenTexture = (id) => entries.get(id)?.texture || null;

/**
 * Screens currently playing, nearest first as ranked by the proximity check:
 * { id, position, normal, source } where `source` is the decoded video or the
 * animated preview canvas (for sampling the screen's average color).
 */
export function getActiveScreens() {
  const out = [];
  entries.forEach((entry, id) => {
    if (!entry.active) return;
    const source = entry.texture === entry.canvasTexture ? entry.ctx.canvas : entry.video;
    out.push({ id, position: entry.position, normal: entry.normal, source, rank: entry.rank ?? 0 });
  });
  return out.sort((a, b) => a.rank - b.rank);
}

/** Called once per frame by VideoExhibitDriver. */
export function updateVideoExhibits(camera, delta, { maxPlaying, suspended, reducedMotion }) {
  const cfg = INTERACTION_CONFIG.video;
  elapsedSinceCheck += delta * 1000;
  if (elapsedSinceCheck >= cfg.checkIntervalMs) {
    elapsedSinceCheck = 0;
    camera.getWorldDirection(scratch.forward);
    const ranked = [];
    entries.forEach((entry) => {
      scratch.toScreen.copy(entry.position).sub(camera.position);
      const dist = scratch.toScreen.length();
      const inFront = scratch.forward.dot(scratch.toScreen) / Math.max(dist, 1e-3) > cfg.facingDot;
      const facesCamera = entry.normal.dot(scratch.toScreen) < 0;
      if (!suspended && dist < cfg.playDistance && inFront && facesCamera) ranked.push({ entry, dist });
    });
    ranked.sort((a, b) => a.dist - b.dist);
    ranked.forEach((r, i) => { r.entry.rank = i; });
    const winners = new Set(ranked.slice(0, maxPlaying).map((r) => r.entry));
    entries.forEach((entry) => setActive(entry, winners.has(entry)));
  }

  const frameTime = 1 / SCENE_CONFIG.station.canvas.fps;
  entries.forEach((entry) => {
    if (!entry.active || reducedMotion || entry.texture !== entry.canvasTexture) return;
    entry.time += delta;
    entry.drawClock += delta;
    if (entry.drawClock < frameTime) return;
    entry.drawClock = 0;
    const { canvas } = entry.ctx;
    drawFallbackScreen(entry.ctx, canvas.width, canvas.height, entry.exhibit, entry.time);
    entry.canvasTexture.needsUpdate = true;
  });
}
