import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PREVIEW_TIME } from './screenMaterial';
import { createScreen, disposeScreen, isLive, probeVideo, setScreenActive } from './videoScreen';

/**
 * Video exhibition engine (framework-free): one screen entry per project, shared by
 * every place that shows it. Only the N closest screens that are in range, in front
 * of the camera and facing it play; everything else pauses.
 */
const entries = new Map();
const scratch = { forward: new THREE.Vector3(), toScreen: new THREE.Vector3() };
const RELEASE_GRACE_MS = 1500;
let elapsedSinceCheck = Infinity;
/** The cinema's hero screen: { id, position, normal, size, playDistance } of what it shows, or null. */
let stage = null;

export { probeVideo };

export function setStageScreen(next) {
  stage = next && { ...next, position: new THREE.Vector3(...next.position), normal: new THREE.Vector3(...next.normal) };
  elapsedSinceCheck = Infinity;
}

/** Creates the screen entry on first use (idempotent, safe to call during render). */
export function ensureScreen(exhibit) {
  if (!entries.has(exhibit.id)) entries.set(exhibit.id, createScreen(exhibit));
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
    if (entry.refs > 0 || entries.get(id) !== entry) return;
    disposeScreen(entry);
    entries.delete(id);
  }, RELEASE_GRACE_MS);
}

export function subscribeScreen(id, cb) {
  const entry = entries.get(id);
  entry?.listeners.add(cb);
  return () => entry?.listeners.delete(cb);
}

export const getScreenTexture = (id) => entries.get(id)?.texture || null;
export const hasLiveVideo = (id) => Boolean(entries.get(id) && isLive(entries.get(id)));

/** What a project's screen shows right now (decoded video or title card), for color sampling. */
export function getScreenSource(id) {
  const entry = entries.get(id);
  if (!entry) return null;
  return isLive(entry) ? entry.video : entry.canvas;
}

/** Playing screens, nearest first: { id, position, normal, size }. */
export function getActiveScreens() {
  return [...entries.values()].filter((e) => e.active).sort((a, b) => a.rank - b.rank)
    .map((e) => ({ id: e.exhibit.id, ...e.anchor }));
}

/** Distance to `anchor` when it is in range and faces the camera, else null. */
function visibleDistance(anchor, camera, range) {
  scratch.toScreen.copy(anchor.position).sub(camera.position);
  const dist = scratch.toScreen.length();
  const inFront = scratch.forward.dot(scratch.toScreen) / Math.max(dist, 1e-3) > INTERACTION_CONFIG.video.facingDot;
  return dist < range && inFront && anchor.normal.dot(scratch.toScreen) < 0 ? dist : null;
}

function rankScreens(camera) {
  camera.getWorldDirection(scratch.forward);
  const ranked = [];
  entries.forEach((entry, id) => {
    const anchors = [];
    if (!entry.exhibit.hero) anchors.push([entry, INTERACTION_CONFIG.video.playDistance]);
    if (stage?.id === id) anchors.push([stage, stage.playDistance]);
    anchors.forEach(([anchor, range]) => {
      const dist = visibleDistance(anchor, camera, range);
      if (dist !== null) ranked.push({ entry, anchor, dist });
    });
  });
  return ranked.sort((a, b) => a.dist - b.dist);
}

/** Called once per frame by VideoExhibitDriver. */
export function updateVideoExhibits(camera, delta, { maxPlaying, suspended, reducedMotion }) {
  if (!suspended && !reducedMotion) PREVIEW_TIME.value += delta;
  elapsedSinceCheck += delta * 1000;
  if (elapsedSinceCheck < INTERACTION_CONFIG.video.checkIntervalMs) return;
  elapsedSinceCheck = 0;
  const winners = new Set();
  (suspended ? [] : rankScreens(camera)).forEach(({ entry, anchor }) => {
    if (winners.has(entry) || winners.size >= maxPlaying) return;
    entry.rank = winners.size;
    entry.anchor = { position: anchor.position, normal: anchor.normal, size: anchor.size };
    winners.add(entry);
  });
  entries.forEach((entry) => setScreenActive(entry, winners.has(entry)));
}
