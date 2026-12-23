/**
 * Tiny event bus between the visitor rig and the audio engine, so the camera
 * never imports audio code: footstep strikes, seat foley, and the arrival in the museum.
 */
const listeners = new Map();

export function onVisitorEvent(type, fn) {
  if (!listeners.has(type)) listeners.set(type, new Set());
  listeners.get(type).add(fn);
  return () => listeners.get(type)?.delete(fn);
}

export function emitVisitorEvent(type, payload) {
  listeners.get(type)?.forEach((fn) => fn(payload));
}
