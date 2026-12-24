import { useCursorStore } from '@/store/useCursorStore';

/** The mouse turns the view from now on, unless the visitor has freed the cursor. */
export function requestGalleryPointerLock() {
  if (typeof document === 'undefined' || useCursorStore.getState().free) return;
  if (new URLSearchParams(window.location.search).has('nolock')) return;
  const isCoarse = window.matchMedia?.('(pointer: coarse)')?.matches;
  if (isCoarse) return;

  const canvas = document.querySelector('canvas[data-gallery-canvas="true"]');
  if (!canvas || document.pointerLockElement === canvas) return;

  try {
    const maybePromise = canvas.requestPointerLock?.();
    if (maybePromise && typeof maybePromise.catch === 'function') {
      maybePromise.catch(() => {});
    }
  } catch {
    // Browser may reject lock during Escape cooldown; handled gracefully
  }
}

export function releaseGalleryPointerLock() {
  if (typeof document === 'undefined') return;
  if (document.pointerLockElement) {
    try {
      document.exitPointerLock?.();
    } catch {
      // Ignore unlock errors
    }
  }
}
