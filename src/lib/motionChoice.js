const KEY = 'p2-motion';
const listeners = new Set();

/** The visitor's own word on motion, over the setting of their device: 'on', or null when they never said. */
export function motionChoice() {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null; // storage is blocked: the device decides
  }
}

export function chooseMotion(value) {
  try {
    if (value) window.localStorage.setItem(KEY, value);
    else window.localStorage.removeItem(KEY);
  } catch {
    return;
  }
  listeners.forEach((l) => l());
}

export function onMotionChoice(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
