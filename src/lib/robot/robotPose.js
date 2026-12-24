/**
 * Where the robot is, written every frame inside the Canvas and read by the
 * dialog camera, the mini-map and the speech bubble. Never React state.
 * `screen` = the top of its fez in CSS pixels, and `face` = half the width of its head; `leading` = it walks ahead of the visitor, so doors open for it too.
 */
export const robotPose = { x: 0, z: 0, headY: 1.2, yaw: 0, ready: false, leading: false, screen: { x: 0, y: 0, face: 0, visible: false } };
