/**
 * Phones: full screen, then turned to landscape. Android obeys; iPhones allow neither
 * from a web page, so RotateGate waits there until the visitor turns the phone.
 * Must be called from a tap.
 */
export async function enterLandscape() {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' });
    await holdLandscape();
  } catch {
    /* not allowed here: RotateGate takes over */
  }
}

/** True while RotateGate covers the museum (read inside useFrame). */
export const rotateGate = { closed: false };

/** Keeps a full-screen page sideways (needs no tap once full screen). */
export async function holdLandscape() {
  if (!document.fullscreenElement) return;
  await window.screen.orientation?.lock?.('landscape')?.catch?.(() => {});
}

/** Lets the phone turn freely again, for dialogs with a keyboard. */
export function releaseLandscape() {
  try {
    window.screen.orientation?.unlock?.();
  } catch {
    /* nothing was locked */
  }
}

export function leaveLandscape() {
  try {
    releaseLandscape();
    if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {});
  } catch {
    /* nothing was locked */
  }
}
