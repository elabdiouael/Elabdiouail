'use client';

import { useEffect } from 'react';
import * as THREE from 'three';
import { FEEL } from '@/config/feel.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { createHolding } from '@/portfolio2d/feel/holding';
import { gsap } from '@/portfolio2d/motion/gsap';

const { damp: DAMP, panel } = FEEL.tilt;
const { damp } = THREE.MathUtils;

/** The panels marked `data-hologram` that are on screen. */
function watchPanels() {
  const seen = new Set();
  const eye = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) seen.add(target);
    else seen.delete(target);
  }));
  const all = document.querySelectorAll('[data-hologram]');
  all.forEach((el) => eye.observe(el));
  return {
    lean: ({ x, y }) => seen.forEach((el) => (el.style.transform = `perspective(900px) rotateX(${(y * panel * 0.7).toFixed(2)}deg) rotateY(${(-x * panel).toFixed(2)}deg)`)),
    stop: () => {
      eye.disconnect();
      all.forEach((el) => (el.style.transform = ''));
    },
  };
}

/** While `on`, leaning the phone looks around: it moves the eye, the light on the worlds, their air, and the panels. */
export function useTilt(on) {
  useEffect(() => {
    if (!on) return undefined;
    const holding = createHolding();
    const panels = watchPanels();
    const lean = { x: 0, y: 0 };
    const { tilt } = stageState;
    const tick = (_, ms) => {
      const dt = Math.min(ms, 100) / 1000;
      if (!holding.lean(lean, dt)) return;
      tilt.active = true;
      tilt.x = damp(tilt.x, lean.x, DAMP, dt);
      tilt.y = damp(tilt.y, lean.y, DAMP, dt);
      panels.lean(tilt);
    };
    window.addEventListener('deviceorientation', holding.read);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('deviceorientation', holding.read);
      gsap.ticker.remove(tick);
      panels.stop();
      Object.assign(tilt, { x: 0, y: 0, active: false });
    };
  }, [on]);
}
