import { exitFullscreen, fullscreenElement, requestFullscreen } from './fullscreen';

/**
 * Phones: full screen, then turned to landscape. Android obeys; iPhones allow neither
 * from a web page, so RotateGate waits there until the visitor turns the phone, then
 * FocusGate for the browser's bars. Call from a tap or when the phone has just been turned.
 */
export async function enterLandscape() {
  try {
    if (!fullscreenElement()) await requestFullscreen();
    await holdLandscape();
  } catch {
    /* not allowed here: the gates take over */
  }
}

/** Pages covering the museum right now (read inside useFrame). */
export const stageGate = { rotate: false, focus: false };

/** Keeps a full-screen page sideways (needs no tap once full screen). */
export async function holdLandscape() {
  if (!fullscreenElement()) return;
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
  releaseLandscape();
  exitFullscreen();
}
