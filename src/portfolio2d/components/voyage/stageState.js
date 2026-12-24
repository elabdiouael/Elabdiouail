/**
 * Mutable state shared between the DOM (ScrollTrigger, pointer, buttons,
 * demos) and the voyage's useFrame: a plain object, never React state, so
 * scrolling, pointer moves and demo sliders cost zero re-renders.
 */
export const stageState = {
  /** Where the scroll sends the ship, in chapters: 2.4 = between worlds 2 and 3. */
  goal: 0,
  /** Where the ship is: it follows the goal with some inertia (written by the pilot). */
  morph: 0,
  /** The world on screen (changes as you walk through the last frame), and the one shown when nothing may move. */
  world: 0,
  stop: 0,
  /** Pointer in normalized device coords (-1..1) and whether it is over the page. */
  pointer: { x: 0, y: 0, active: false },
  /** How the phone leans, -1..1 to the right and up; `active` once it has told (see feel/useTilt.js). */
  tilt: { x: 0, y: 0, active: false },
  /** A finger moved sideways spins the worlds: how fast (radians per second) and how far they are. */
  spin: { speed: 0, angle: 0 },
  /** 0 = calm, 1 = the world has broken apart (the button nobody should press). */
  chaos: 0,
  /** Last click on empty space: place in NDC + count, so the stage notices each one. */
  shock: { x: 0, y: 0, count: 0 },
  /** Color the world leans toward (a demo's verdict, a chosen skill), amount 0..1. */
  tint: { color: '#ffffff', amount: 0 },
  /** 1 = still far from the first world, 0 = arrived (see arrive()). */
  approach: 1,
  /** How much of each chapter has been read, 0..1, in the order of the route. */
  read: [],
  /** 1 while a button is pointed at: the next gate gathers in the distance. */
  hint: 0,
  /** 0..1 over the very end of the page: going down toward home. */
  landing: 0,
  /** How fast the ship flies, 0..1 (written by the pilot, read by the stars). */
  warp: 0,
  /** True once the first world has been drawn. */
  ready: false,
};

/** Leans the world toward a color (null clears it). */
export function setStageTint(color, amount = 0.6) {
  stageState.tint = color ? { color, amount } : { color: stageState.tint.color, amount: 0 };
}

/** Shows (1) or hides (0) the next gate while a button is pointed at. */
export function setStageHint(value) {
  stageState.hint = value;
}

/** Breaks the world apart (1) or puts it back together (0). */
export function setStageChaos(value) {
  stageState.chaos = value;
}

/** Sends a ring of light over the world from a point given in normalized device coords. */
export function sendStageShock(x, y) {
  stageState.shock = { x, y, count: stageState.shock.count + 1 };
}
