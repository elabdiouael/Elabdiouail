/**
 * Where the visitor stands and looks, written every frame by PoseTracker
 * (inside the Canvas) and read by DOM widgets such as the mini-map through
 * requestAnimationFrame: a plain mutable object, never React state.
 * yaw 0 looks toward -Z (north); positive yaw turns left (toward -X).
 */
export const visitorPose = { x: 0, z: 0, yaw: 0, ready: false };
