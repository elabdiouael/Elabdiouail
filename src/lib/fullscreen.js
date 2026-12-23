import { TOUCH_CONFIG } from '@/config/touch.config';

/** The Fullscreen API under both of its names (older iPads only know the prefixed one). */
export const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;

export function requestFullscreen() {
  const root = document.documentElement;
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  return request?.call(root, { navigationUI: 'hide' });
}

export function exitFullscreen() {
  if (!fullscreenElement()) return;
  (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
}

/** Opened from the Home Screen icon: no browser around the museum at all. */
const isApp = () => Boolean(navigator.standalone)
  || window.matchMedia('(display-mode: standalone)').matches
  || (window.matchMedia('(display-mode: fullscreen)').matches && !fullscreenElement());

/**
 * How this device gives the whole screen to the museum:
 * 'app' already does, 'api' = Fullscreen API, 'swipe' = iPhone, where only
 * scrolling the page tucks the browser's bars away.
 */
export function focusKind() {
  if (isApp()) return 'app';
  const root = document.documentElement;
  return root.requestFullscreen || root.webkitRequestFullscreen ? 'api' : 'swipe';
}

/** Is the museum alone on the (landscape) screen right now? */
export function isImmersive() {
  const kind = focusKind();
  if (kind === 'app') return true;
  if (kind === 'api') return Boolean(fullscreenElement());
  return window.innerHeight >= Math.min(window.screen.width, window.screen.height) * TOUCH_CONFIG.focus.fullShare;
}

/** Calls `onChange` whenever isImmersive() may have changed. */
export function watchImmersive(onChange) {
  const events = ['fullscreenchange', 'webkitfullscreenchange'];
  window.addEventListener('resize', onChange);
  events.forEach((e) => document.addEventListener(e, onChange));
  return () => {
    window.removeEventListener('resize', onChange);
    events.forEach((e) => document.removeEventListener(e, onChange));
  };
}
