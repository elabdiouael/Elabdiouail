'use client';

import { useEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { finePointer } from '@/portfolio2d/hooks/useMotionPrefs';
import { sendStageShock, stageState } from '@/portfolio2d/components/voyage/stageState';

const CALM = 'a, button, input, textarea, select, label, canvas, [role="button"], [role="dialog"], [data-no-shock]';

const { sections, flight } = PORTFOLIO2D_CONFIG;

/**
 * Feeds the voyage from the DOM: each chapter boundary flies the ship from one world to the
 * next (goal = sum of the boundary progresses); the pointer lights the world's tiles and a
 * click on empty space sends a ring over them.
 */
export function useStageDriver(ready) {
  useEffect(() => {
    if (!ready) return undefined;
    const parts = new Array(sections.length).fill(0);
    const triggers = sections.slice(1).map((s, i) =>
      document.getElementById(s.id) &&
      ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: flight.start,
        end: flight.end,
        onUpdate: (self) => {
          parts[i + 1] = self.progress;
          stageState.goal = parts.reduce((a, b) => a + b, 0);
        },
      }),
    );

    const finale = document.getElementById('finale');
    triggers.push(finale && ScrollTrigger.create({ trigger: finale, start: flight.land, end: 'max', onUpdate: (self) => (stageState.landing = self.progress) }));

    const onMove = (e) => {
      stageState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      stageState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      stageState.pointer.active = true;
    };
    const onLeave = () => (stageState.pointer.active = false);
    const onDown = (e) => {
      if (e.button !== 0 || e.target.closest?.(CALM)) return;
      sendStageShock((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    if (finePointer()) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    }
    return () => {
      triggers.forEach((t) => t && t.kill());
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      Object.assign(stageState, { goal: 0, morph: 0, landing: 0, approach: 1, ready: false });
    };
  }, [ready]);
}
