'use client';

import { useRef } from 'react';
import { ModelLab } from '@/portfolio2d/components/model3d/ModelLab';
import { usePortfolio } from '@/portfolio2d/context';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import ui from '@/portfolio2d/sections/section.module.css';

/** 3D Lab: the visitor's turn to play with real-time 3D. */
export function LabSection({ hasWebGL }) {
  const ref = useRef(null);
  const { notify } = usePortfolio();
  useSectionMotion(ref);
  return (
    <section id="lab" ref={ref} className={ui.section} aria-labelledby="p2-lab-title">
      <div className={ui.inner}>
        <div className={ui.head}>
          <div>
            <span className={ui.index} data-fade>06 — 3D Lab</span>
            <h2 id="p2-lab-title" className={ui.title} data-split="words">Your turn to <em>play.</em></h2>
          </div>
          <p className={ui.lead} data-fade="0.1">Orbit, re-glaze, explode and light these pieces in real time — the same Three.js craft behind the museum.</p>
        </div>
        <div data-fade="0.15"><ModelLab hasWebGL={hasWebGL} notify={notify} /></div>
      </div>
    </section>
  );
}
