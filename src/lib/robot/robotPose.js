/**
 * Where the robot is, written every frame inside the Canvas and read by the
 * dialog camera, the mini-map and the speech bubble. Never React state.
 * `screen` = its head in CSS pixels; `leading` = it walks ahead of the visitor, so doors open for it too.
 */
export const robotPose = { x: 0, z: 0, headY: 1.2, yaw: 0, ready: false, leading: false, screen: { x: 0, y: 0, visible: false } };
