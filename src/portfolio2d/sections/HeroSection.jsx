'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { HERO, PROJECT_CHAPTERS } from '@/data/chapterContent';
import { WorldPetals } from '@/portfolio2d/components/bloom/WorldPetals';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { usePortfolio } from '@/portfolio2d/context';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { layLetters, useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/HeroSection.module.css';

const { arrival, sections } = PORTFOLIO2D_CONFIG;
const PROJECTS = PROJECT_CHAPTERS.map((c) => sections.find((s) => s.id === c.id));

/** Home port: the statement, whose letters fly in as the ship arrives, beside the planet of layers. */
export function HeroSection({ hasWebGL }) {
  const ref = useRef(null);
  const { introDone, goTo3D } = usePortfolio();
  useSectionMotion(ref);

  useLayoutEffect(() => {
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      if (!introDone) {
        gsap.set('[data-line]', { '--p2-lay': 0 });
        gsap.set('[data-after]', { autoAlpha: 0 });
        return;
      }
      layLetters('[data-line]', { stagger: arrival.layStagger });
      gsap.fromTo('[data-after]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, delay: arrival.laySeconds });
    }, ref);
    return () => ctx.revert();
  }, [introDone]);

  return (
    <section id="atrium" ref={ref} className={styles.hero} aria-labelledby="p2-hero-title">
      <div className={styles.copy} data-flight="out">
        <h1 id="p2-hero-title" className={styles.statement} data-hologram>
          {HERO.lines.map((l) => <span key={l} data-line><LivingText>{l}</LivingText> </span>)}
        </h1>
        <div className={styles.after} data-after>
          <p className={styles.lead}>{HERO.lead}</p>
          <div className={styles.ctas}>
            <WorldPetals worlds={PROJECTS}>
              <Magnetic>
                <button type="button" className={ui.btn} onClick={() => scrollToTarget('#kyntus')} data-bloom data-cursor="Take off">{HERO.ctaWork}</button>
              </Magnetic>
            </WorldPetals>
            {hasWebGL && (
              <Magnetic>
                <button type="button" className={ui.btnGhost} onClick={() => goTo3D(null)} data-bloom data-cursor="Enter 3D">{HERO.ctaMuseum}</button>
              </Magnetic>
            )}
            <button type="button" className={ui.link} onClick={() => scrollToTarget('#contact')} data-cursor="Write">{HERO.ctaWrite}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
