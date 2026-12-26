'use client';

import { useEffect } from 'react';
import { FEEL } from '@/config/feel.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { sendStageShock, stageState } from '@/portfolio2d/components/voyage/stageState';

const CALM = 'a, button, input, textarea, select, label, canvas, [role="button"], [role="dialog"], [data-no-shock]';

const { sections, flight } = PORTFOLIO2D_CONFIG;
const toStage = ({ clientX, clientY }) => [(clientX / window.innerWidth) * 2 - 1, -((clientY / window.innerHeight) * 2 - 1)];

/** The scroll: crossings walk from one world to the next, chapters tell how far they have been read, the end of the page lands. */
function followScroll() {
  const parts = new Array(sections.length).fill(0);
  stageState.read = new Array(sections.length).fill(0);
  const triggers = sections.map(({ id }, i) => {
    const trigger = document.getElementById(id);
    return trigger && ScrollTrigger.create({ trigger, ...flight.read, onUpdate: (self) => (stageState.read[i] = self.progress) });
  });
  document.querySelectorAll('[data-crossing]').forEach((trigger) => {
    const i = sections.findIndex((s) => s.id === trigger.dataset.crossing);
    const walk = (self) => {
      parts[i] = self.progress;
      stageState.goal = parts.reduce((a, b) => a + b, 0);
    };
    triggers.push(ScrollTrigger.create({ trigger, ...flight.cross, onUpdate: walk, onRefresh: walk }));
  });
  const finale = document.getElementById('finale');
  triggers.push(finale && ScrollTrigger.create({ trigger: finale, start: flight.land, end: 'max', onUpdate: (self) => (stageState.landing = self.progress) }));
  return () => triggers.forEach((t) => t && t.kill());
}

/** A finger that moves more sideways than up or down spins the world. */
function spinWith(last, touch, ms) {
  const dx = touch.clientX - last.x;
  if (Math.abs(dx) <= Math.abs(touch.clientY - last.y) * 1.2) return;
  stageState.spin.speed = ((dx / window.innerWidth) * FEEL.spin.perScreen * 1000) / Math.max(ms, 8);
}

/** The pointer, or the finger while it scrolls, lights the layers of the world; a click or tap on empty space sends a ring over them. */
function followPointer() {
  const last = { x: 0, y: 0, time: 0 };
  const finger = (e) => {
    const [touch] = e.touches;
    if (e.type === 'touchmove') spinWith(last, touch, e.timeStamp - last.time);
    Object.assign(last, { x: touch.clientX, y: touch.clientY, time: e.timeStamp });
    at(touch);
  };
  const at = (point) => {
    [stageState.pointer.x, stageState.pointer.y] = toStage(point);
    stageState.pointer.active = true;
  };
  const listeners = [
    [window, 'pointermove', (e) => e.pointerType !== 'touch' && at(e)],
    [document.documentElement, 'pointerleave', (e) => e.pointerType !== 'touch' && (stageState.pointer.active = false)],
    [window, 'touchstart', finger],
    [window, 'touchmove', finger],
    [window, 'touchend', () => (stageState.pointer.active = false)],
    [window, 'touchcancel', () => (stageState.pointer.active = false)],
    [window, 'click', (e) => !e.target.closest?.(CALM) && sendStageShock(...toStage(e))],
  ];
  listeners.forEach(([on, name, run]) => on.addEventListener(name, run, { passive: true }));
  return () => listeners.forEach(([on, name, run]) => on.removeEventListener(name, run));
}

/** Feeds the voyage from the page: how far the visitor has scrolled, and where they point. */
export function useStageDriver() {
  useEffect(() => {
    const stops = [followScroll(), followPointer()];
    return () => {
      stops.forEach((stop) => stop());
      Object.assign(stageState, { goal: 0, morph: 0, stop: 0, world: 0, landing: 0, approach: 1, hint: 0, read: [], ready: false });
    };
  }, []);
}
