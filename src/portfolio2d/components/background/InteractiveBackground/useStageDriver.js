'use client';

import { useEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { finePointer } from '@/portfolio2d/hooks/useMotionPrefs';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';

const { sections, stage } = PORTFOLIO2D_CONFIG;

/**
 * Feeds the 3D stage from the DOM: each section boundary scrubs the swarm
 * from the previous formation to the next (morph = sum of the boundary
 * progresses), page progress drives the background, the pointer drives
 * parting / glints.
 */
export function useStageDriver(ready) {
  useEffect(() => {
    if (!ready) return undefined;
    const parts = new Array(sections.length).fill(0);
    const triggers = sections.slice(1).map((s, i) =>
      document.getElementById(s.id) &&
      ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: 'top 92%',
        end: 'top 22%',
        scrub: stage.morph.scrub,
        onUpdate: (self) => {
          parts[i + 1] = self.progress;
          stageState.morph = parts.reduce((a, b) => a + b, 0);
        },
      }),
    );
    const page = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => (stageState.progress = self.progress) });

    const onMove = (e) => {
      stageState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      stageState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      stageState.pointer.active = true;
    };
    const onLeave = () => (stageState.pointer.active = false);
    if (finePointer()) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    }
    return () => {
      triggers.forEach((t) => t && t.kill());
      page.kill();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      stageState.morph = 0;
    };
  }, [ready]);
}
