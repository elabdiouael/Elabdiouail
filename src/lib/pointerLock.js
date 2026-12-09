export function requestGalleryPointerLock() {
  if (typeof document === 'undefined') return;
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
