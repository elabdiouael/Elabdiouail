/** Frames left during which the static sun shadow map is re-rendered (mood fades, door motion). */
export const shadowRefresh = { frames: 0 };

export function requestShadowRefresh(frames = 2) {
  shadowRefresh.frames = Math.max(shadowRefresh.frames, frames);
}
