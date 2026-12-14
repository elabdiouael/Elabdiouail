/**
 * Mutable state shared between the DOM (ScrollTrigger, pointer, hovers) and
 * the 3D stage's useFrame — plain object, never React state, so scrolling
 * and pointer moves cost zero re-renders.
 */
export const stageState = {
  /** Float formation index along FORMATION_ORDER (scrubbed by scroll). */
  morph: 0,
  /** Whole-page scroll progress 0 → 1. */
  progress: 0,
  /** Pointer in normalized device coords (-1..1) and whether it is over the page. */
  pointer: { x: 0, y: 0, active: false },
  /** Accent color (hex) the swarm flashes while a skill pillar is hovered; null = none. */
  highlight: null,
  /** Set to true by the stage after its first rendered frame. */
  ready: false,
};

/** Sets (or clears with null) the accent the swarm flashes. */
export function setStageHighlight(color) {
  stageState.highlight = color;
}
