'use client';

import { useEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { finePointer, motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';

const { hover } = PORTFOLIO2D_CONFIG;

/**
 * Pointer-driven hover effects written straight to the DOM in one RAF per
 * move (no React re-renders): `--mx/--my` glaze spotlight (px), `--rx/--ry`
 * 3D tilt (deg) and magnetic `--tx/--ty` pull (px). Fine pointers only.
 */
function usePointerVars(ref, compute, reset) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer()) return undefined;
    let raf = 0;
    let last = null;
    const flush = () => {
      raf = 0;
      if (!last) return;
      const r = el.getBoundingClientRect();
      const vars = compute(last.clientX - r.left, last.clientY - r.top, r);
      Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
    };
    const onMove = (e) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const onLeave = () => {
      last = null;
      Object.entries(reset).forEach(([k, v]) => el.style.setProperty(k, v));
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, compute, reset]);
}

const spot = (x, y) => ({ '--mx': `${x}px`, '--my': `${y}px` });
const SPOT_RESET = { '--mx': '-999px', '--my': '-999px' };
export function useSpotlight(ref) {
  usePointerVars(ref, spot, SPOT_RESET);
}

const tilt = (x, y, r) => {
  if (!motionAllowed()) return {};
  const nx = x / r.width - 0.5;
  const ny = y / r.height - 0.5;
  return { '--ry': `${(nx * hover.tiltMaxDeg * 2).toFixed(2)}deg`, '--rx': `${(-ny * hover.tiltMaxDeg * 2).toFixed(2)}deg`, ...spot(x, y) };
};
const TILT_RESET = { '--rx': '0deg', '--ry': '0deg', ...SPOT_RESET };
export function useTilt3D(ref) {
  usePointerVars(ref, tilt, TILT_RESET);
}

const magnet = (x, y, r) => {
  if (!motionAllowed()) return {};
  return { '--tx': `${((x - r.width / 2) * hover.magnetStrength).toFixed(1)}px`, '--ty': `${((y - r.height / 2) * hover.magnetStrength).toFixed(1)}px` };
};
const MAGNET_RESET = { '--tx': '0px', '--ty': '0px' };
export function useMagnetic(ref) {
  usePointerVars(ref, magnet, MAGNET_RESET);
}
