'use client';

import { useRef } from 'react';
import { ModelLab } from '@/portfolio2d/components/model3d/ModelLab';
import { usePortfolio } from '@/portfolio2d/context';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';

/** 3D Lab: the visitor's turn to play with real-time 3D. */
export function LabSection({ hasWebGL }) {
  const ref = useRef(null);
  const { notify } = usePortfolio();
  useSectionMotion(ref);
  return (
    <section id="lab" ref={ref} className={ui.section} aria-labelledby="p2-lab-title">
      <div className={ui.inner} data-flight>
        <div className={ui.head}>
          <div>
            <h2 id="p2-lab-title" className={ui.title} data-lay><LivingText>Your turn to play</LivingText></h2>
            <p className={ui.lead}>Orbit, re-glaze, explode and light these pieces in real time: the same Three.js craft behind the museum.</p>
          </div>
        </div>
        <div><div data-unfold><ModelLab hasWebGL={hasWebGL} notify={notify} /></div></div>
      </div>
    </section>
  );
}
