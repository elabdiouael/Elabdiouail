import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { VOYAGE } from '@/config/voyage.config';

const { dpr, slowMs, frames, worthIt } = VOYAGE.budget;

/** The resolution to start with on this screen. */
export function startDpr(isTouch) {
  const most = Math.min(window.devicePixelRatio || 1, isTouch ? VOYAGE.budget.startTouch : dpr[0]);
  return dpr.find((d) => d <= most) ?? 1;
}

/**
 * Watches the frame rate and lowers the resolution, one step at a time, until the flight is smooth.
 * When every step was in vain (the device itself draws fewer frames, to save its battery), the picture
 * gets its sharpness back and is left alone.
 */
export function useFrameBudget() {
  // The first frames compile shaders: they do not count.
  const watch = useRef({ time: 0, count: -30, first: null, done: false });
  useFrame(({ gl, setDpr }, delta) => {
    const w = watch.current;
    if (w.done) return;
    w.count += 1;
    if (w.count <= 0 || delta > 0.5) return;
    w.time += delta * 1000;
    if (w.count < frames) return;
    const ms = w.time / w.count;
    w.time = 0;
    w.count = 0;
    if (ms <= slowMs) return;
    const now = gl.getPixelRatio();
    w.first ??= { ms, dpr: now };
    const lower = dpr.find((d) => d < now - 0.01);
    if (lower) setDpr(lower);
    else {
      w.done = true;
      if (ms > w.first.ms * worthIt) setDpr(w.first.dpr);
    }
  });
}
