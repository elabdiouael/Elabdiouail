'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { ArrowRightIcon } from '@/portfolio2d/components/brand/icons';
import { CvLink } from '@/portfolio2d/components/button/CvLink';
import { LiveClock } from '@/portfolio2d/components/brand/LiveClock';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { usePortfolio } from '@/portfolio2d/context';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap, SplitText } from '@/portfolio2d/motion/gsap';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/HeroSection.module.css';

const [FIRST, ...REST] = PROFILE.name.split(' ');

/**
 * Atrium: a monumental split name (difference-blended over the 3D rosette),
 * telemetry, role and CTAs. Plays its entrance once the preloader lifts, then
 * the two name lines drift apart and fade as you scroll away.
 */
export function HeroSection({ hasWebGL }) {
  const ref = useRef(null);
  const { introDone, goTo3D } = usePortfolio();

  useLayoutEffect(() => {
    const root = ref.current;
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      const splits = gsap.utils.toArray('[data-name]', root).map((el) => SplitText.create(el, { type: 'chars', mask: 'chars' }));
      const chars = splits.flatMap((s) => s.chars);
      if (!introDone) {
        gsap.set(chars, { yPercent: 115 });
        gsap.set('[data-intro]', { autoAlpha: 0, y: 30 });
        return;
      }
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(chars, { yPercent: 115, rotate: 8 }, { yPercent: 0, rotate: 0, duration: 1.6, stagger: 0.045 })
        .fromTo('[data-intro]', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.5);
      const out = { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 };
      gsap.to('[data-line="0"]', { xPercent: -18, autoAlpha: 0.15, ease: 'none', scrollTrigger: out });
      gsap.to('[data-line="1"]', { xPercent: 18, autoAlpha: 0.15, ease: 'none', scrollTrigger: out });
      gsap.to('[data-hero-foot]', { yPercent: -60, autoAlpha: 0, ease: 'none', scrollTrigger: out });
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  return (
    <section id="atrium" ref={ref} className={styles.hero} aria-labelledby="p2-hero-title">
      <div className={styles.telemetry} data-intro>
        <span>{PROFILE.location}</span>
        <span>{PORTFOLIO2D_CONFIG.telemetry.coords}</span>
        <LiveClock />
        <span className={styles.status}><span className={styles.pulse} aria-hidden="true" />{PROFILE.availability}</span>
      </div>

      <h1 id="p2-hero-title" className={styles.name} aria-label={PROFILE.name}>
        <span className={styles.line} data-line="0" data-name aria-hidden="true">{FIRST}</span>
        <span className={`${styles.line} ${styles.lineEnd}`} data-line="1" data-name aria-hidden="true">{REST.join(' ')}</span>
      </h1>

      <div className={styles.foot} data-hero-foot>
        <div className={styles.copy}>
          <p className={styles.role} data-intro>{PROFILE.title}</p>
          <p className={styles.summary} data-intro>{PROFILE.summary}</p>
        </div>
        <div className={styles.ctas} data-intro>
          <Magnetic>
            <button type="button" className={ui.btn} onClick={() => scrollToTarget('#exhibits')} data-cursor="SCROLL">
              See the work <ArrowRightIcon />
            </button>
          </Magnetic>
          {hasWebGL && (
            <Magnetic>
              <button type="button" className={ui.btnGhost} onClick={() => goTo3D(null)} data-cursor="ENTER 3D">Walk the 3D museum</button>
            </Magnetic>
          )}
          <CvLink className={ui.link} />
        </div>
        <span className={styles.cue} aria-hidden="true" data-intro><span className={styles.cueLine} />Scroll</span>
      </div>
    </section>
  );
}
