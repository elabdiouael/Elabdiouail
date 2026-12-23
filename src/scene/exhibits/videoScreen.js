import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { facingNormal } from '@/data/placements';
import { drawTitleCard } from '@/scene/exhibits/drawTitleCard';

const probes = new Map();

/** HEAD-checks a video URL once per session (missing files keep the title card). */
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

/** Screen of one project: a title card drawn once, replaced by its video when that has decoded. */
export function createScreen(exhibit) {
  const { width, height, anisotropy } = SCENE_CONFIG.station.canvas;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  drawTitleCard(canvas.getContext('2d'), width, height, exhibit);
  const cardTexture = new THREE.CanvasTexture(canvas);
  cardTexture.colorSpace = THREE.SRGBColorSpace;
  cardTexture.anisotropy = anisotropy;
  return {
    exhibit, canvas, cardTexture, texture: cardTexture, video: null, hasVideo: null,
    active: false, refs: 0, listeners: new Set(), size: exhibit.screen,
    position: new THREE.Vector3(...exhibit.position),
    normal: new THREE.Vector3(...facingNormal(exhibit.rotation)),
  };
}

export const isLive = (screen) => screen.texture !== screen.cardTexture;

function attachVideo(screen) {
  const video = document.createElement('video');
  Object.assign(video, { muted: true, defaultMuted: true, loop: true, playsInline: true, preload: 'auto' });
  video.crossOrigin = 'anonymous';
  video.addEventListener('loadeddata', () => {
    const tex = new THREE.VideoTexture(video);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    screen.texture = tex;
    screen.listeners.forEach((cb) => cb());
    if (screen.active) video.play().catch(() => {});
  }, { once: true });
  video.addEventListener('error', () => { screen.hasVideo = false; }, { once: true });
  video.src = screen.exhibit.videoUrl;
  screen.video = video;
}

/** Plays or pauses a screen; the first activation looks for its video file. */
export function setScreenActive(screen, active) {
  if (screen.active === active) return;
  screen.active = active;
  if (!active) {
    screen.video?.pause();
    return;
  }
  if (screen.hasVideo === null) {
    screen.hasVideo = 'probing';
    probeVideo(screen.exhibit.videoUrl).then((ok) => {
      screen.hasVideo = ok;
      if (ok && !screen.video) attachVideo(screen);
    });
  } else if (screen.video && isLive(screen)) {
    screen.video.play().catch(() => {});
  }
}

export function disposeScreen(screen) {
  if (screen.video) {
    screen.video.pause();
    screen.video.removeAttribute('src');
    screen.video.load();
  }
  if (isLive(screen)) screen.texture.dispose();
  screen.cardTexture.dispose();
}
