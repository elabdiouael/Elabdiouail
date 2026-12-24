import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { VOYAGE } from '@/config/voyage.config';

const { dpr, slowMs, frames } = VOYAGE.budget;

/** The resolution to start with on this screen. */
export function startDpr(isTouch) {
  const most = Math.min(window.devicePixelRatio || 1, isTouch ? VOYAGE.budget.startTouch : dpr[0]);
  return dpr.find((d) => d <= most) ?? 1;
}

/** Watches the frame rate and lowers the resolution, one step at a time, until the flight is smooth. */
export function useFrameBudget() {
  const watch = useRef({ time: 0, count: -30 }); // the first frames compile shaders: they do not count
  useFrame(({ gl, setDpr }, delta) => {
    const w = watch.current;
    w.count += 1;
    if (w.count <= 0 || delta > 0.5) return;
    w.time += delta * 1000;
    if (w.count < frames) return;
    const slow = w.time / w.count > slowMs;
    w.time = 0;
    w.count = 0;
    const lower = dpr.find((d) => d < gl.getPixelRatio() - 0.01);
    if (slow && lower) setDpr(lower);
  });
}
