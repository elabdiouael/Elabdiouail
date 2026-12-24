/**
 * The walk Zelli is leading, written every frame inside the Canvas (scene/robot/guideWalk.js)
 * and read by the floor stars, the hand-in-hand walk and the guide bar. Never React state.
 * `way` = planWalk(), `s` = meters done, `left` = meters to go.
 * `pull` = where its hand draws the visitor: { x, z, speed }, or null.
 * `look` = what the visitor's eyes are drawn to: { x, z, y? }, or null.
 */
export const guidePose = { way: null, run: 0, s: 0, left: 0, pull: null, look: null };
