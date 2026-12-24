/**
 * Holds a frame rate by moving one number (a resolution) between `min` and `max`.
 * `frame(delta)` once per frame; it returns 'too slow' when even `min` is not enough.
 * Every setting is described at QUALITY_CONFIG.auto.
 */
export function createFrameRateKeeper({ max, min, start, apply, ...cfg }) {
  let value = Math.max(min, Math.min(max, start));
  let target = cfg.targetFps;
  let ceiling = Infinity; // a value that proved too slow
  let steady = value; // the last one that held
  let climbed = false; // the latest move was a try upwards
  let descent = null; // where the current way down began: { value, fps }
  let time = 0, frames = 0, good = 0, bad = 0, stalls = 0;

  const set = (next) => {
    value = next;
    apply(next);
  };
  set(value);

  const slow = (fps) => {
    good = 0;
    bad += 1;
    if (bad < cfg.badWindows && fps > target * cfg.panicRatio) return null;
    bad = 0;
    if (climbed) {
      climbed = false;
      ceiling = value;
      set(steady);
      return null;
    }
    if (value <= min) {
      const from = descent;
      descent = null;
      // Far fewer pixels, same speed: something else sets the pace, so keep the sharp picture.
      if (!from || fps >= from.fps * cfg.gain || fps < cfg.playableFps) return 'too slow';
      target = Math.min(fps, from.fps);
      ceiling = Infinity;
      set(from.value);
      return null;
    }
    descent ??= { value, fps };
    ceiling = value;
    set(Math.max(min, value * Math.max(cfg.maxDrop, Math.sqrt(fps / target))));
    return null;
  };

  const smooth = (fps) => {
    bad = 0;
    descent = null;
    target = Math.min(cfg.targetFps, Math.max(target, fps));
    good += 1;
    if (good < cfg.goodWindows) return;
    steady = value;
    climbed = false;
    if (good >= cfg.forgetWindows) ceiling = Infinity;
    const next = Math.min(max, value * cfg.climb);
    if (value >= max || next >= ceiling) return;
    good = 0;
    climbed = true;
    set(next);
  };

  return {
    frame(delta) {
      if (!cfg.enabled) return null;
      // Tab switches and loading stalls are not a slow machine, unless they keep coming.
      stalls = delta > cfg.ignoreAbove ? stalls + 1 : 0;
      if (stalls > 0 && stalls < cfg.stallFrames) return null;
      time += delta;
      frames += 1;
      if (time < cfg.windowSeconds) return null;
      const fps = frames / time;
      time = 0;
      frames = 0;
      if (fps < target * cfg.lowRatio) return slow(fps);
      smooth(fps);
      return null;
    },
  };
}
