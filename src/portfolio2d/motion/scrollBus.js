'use client';

/**
 * Shared handle on the Lenis instance (smooth scroll) so anchors, the
 * command palette and dialogs can drive it without prop drilling.
 * Falls back to native scrolling when Lenis is off (reduced motion).
 */
let lenis = null;
let locks = 0;

export function setLenis(instance) {
  lenis = instance;
}

export function getScrollVelocity() {
  return lenis ? lenis.velocity : 0;
}

export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (lenis) lenis.scrollTo(el ?? target, { duration: 1.6, ...opts });
  else if (el instanceof HTMLElement) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.scrollTo({ top: Number(target) || 0, behavior: 'smooth' });
}

/** Ref-counted lock used by modals / the palette. */
export function lockScroll(on) {
  locks = Math.max(0, locks + (on ? 1 : -1));
  if (!lenis) return;
  if (locks) lenis.stop();
  else lenis.start();
}
