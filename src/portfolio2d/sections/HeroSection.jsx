'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { HERO } from '@/data/chapterContent';
import { ArrowRightIcon } from '@/portfolio2d/components/brand/icons';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { usePortfolio } from '@/portfolio2d/context';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap, SplitText } from '@/portfolio2d/motion/gsap';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/HeroSection.module.css';

const { personas } = PORTFOLIO2D_CONFIG;

/**
 * Chapter 00: a serif statement beside the armillary sculpture (three rings =
 * the three disciplines). Lines rise out of masks once the preloader lifts,
 * then drift and fade as the first chapter takes over.
 */
export function HeroSection({ hasWebGL }) {
  const ref = useRef(null);
  const { introDone, goTo3D } = usePortfolio();

  useLayoutEffect(() => {
    const root = ref.current;
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      const split = SplitText.create('[data-statement]', { type: 'lines', mask: 'lines' });
      if (!introDone) {
        gsap.set(split.lines, { yPercent: 110 });
        gsap.set('[data-intro]', { autoAlpha: 0, y: 24 });
        return;
      }
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(split.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.5, stagger: 0.12 })
        .fromTo('[data-intro]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, 0.45);
      gsap.to('[data-statement]', { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom 20%', scrub: 0.6 } });
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  return (
    <section id="atrium" ref={ref} className={styles.hero} aria-labelledby="p2-hero-title">
      <div className={styles.copy}>
        <p className={styles.kicker} data-intro>
          <span className={styles.pulse} aria-hidden="true" />{HERO.kicker}
        </p>
        <h1 id="p2-hero-title" className={styles.statement} data-statement>
          {HERO.lines.map((l, i) => <span key={l} className={i % 2 ? styles.em : undefined}>{l} </span>)}
        </h1>
        <p className={styles.lead} data-intro>{HERO.lead}</p>
        <div className={styles.ctas} data-intro>
          <Magnetic>
            <button type="button" className={ui.btn} onClick={() => scrollToTarget('#kyntus')} data-cursor="ENTER">
              {HERO.ctaWork} <ArrowRightIcon />
            </button>
          </Magnetic>
          {hasWebGL && (
            <Magnetic>
              <button type="button" className={ui.btnGhost} onClick={() => goTo3D(null)} data-cursor="ENTER 3D">{HERO.ctaMuseum}</button>
            </Magnetic>
          )}
          <button type="button" className={ui.link} onClick={() => scrollToTarget('#contact')} data-cursor="WRITE">{HERO.ctaWrite} →</button>
        </div>
      </div>
      <ul className={styles.minds} data-intro aria-label="Three disciplines">
        {Object.values(personas).map((p) => (
          <li key={p.label} style={{ '--c': p.color }}>
            <span className={styles.mindName}>{p.label}</span>
            <span className={styles.mindNote}>{p.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
