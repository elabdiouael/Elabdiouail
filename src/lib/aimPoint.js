import * as THREE from 'three';
import { useCursorStore } from '@/store/useCursorStore';

const CENTER = new THREE.Vector2(0, 0);

/** Where the free cursor is, in normalized device coordinates (-1..1). `inside` = over the museum, not over a button. */
export const cursorPoint = { ndc: new THREE.Vector2(), inside: false };

export function moveCursorPoint(event, canvas) {
  cursorPoint.inside = event.target === canvas;
  const { left, top, width, height } = canvas.getBoundingClientRect();
  cursorPoint.ndc.set(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - top) / height) * 2);
}

/** What the visitor aims with: the middle of the view, or the free cursor (null while it is over a button). */
export function aimPoint() {
  if (!useCursorStore.getState().free) return CENTER;
  return cursorPoint.inside ? cursorPoint.ndc : null;
}
