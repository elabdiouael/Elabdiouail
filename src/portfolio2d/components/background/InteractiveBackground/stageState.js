/**
 * Mutable state shared between the DOM (ScrollTrigger, pointer, buttons,
 * demos) and the 3D stage's useFrame: a plain object, never React state, so
 * scrolling, pointer moves and demo sliders cost zero re-renders.
 */
export const stageState = {
  /** Float chapter index (scrubbed by scroll): the shards blend chapter floor → ceil. */
  morph: 0,
  /** Whole-page scroll progress 0 → 1. */
  progress: 0,
  /** Pointer in normalized device coords (-1..1) and whether it is over the page. */
  pointer: { x: 0, y: 0, active: false },
  /** 0 = calm, 1 = exploded (the "Don't press" button). */
  chaos: 0,
  /** Last click on empty space: NDC position + timestamp (seconds, performance clock). */
  shock: { x: 0, y: 0, at: -100 },
  /** Color the shards lean toward (a demo's verdict, a hovered skill), amount 0..1. */
  tint: { color: '#ffffff', amount: 0 },
  /** Set to true by the stage after its first rendered frame. */
  ready: false,
};

/** Leans the shards toward a color (null clears it). */
export function setStageTint(color, amount = 0.6) {
  stageState.tint = color ? { color, amount } : { color: stageState.tint.color, amount: 0 };
}

/** Kept for older callers: a hovered accent is a strong tint. */
export function setStageHighlight(color) {
  setStageTint(color, 0.7);
}

/** Explodes (1) or calms (0) the shard field. */
export function setStageChaos(value) {
  stageState.chaos = value;
}

/** Sends a shockwave ring from a point given in normalized device coords. */
export function sendStageShock(x, y) {
  stageState.shock = { x, y, at: performance.now() / 1000 };
}
