'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { TIMELINE } from '@/data/cv';
import { JourneyCard } from '@/portfolio2d/components/card/JourneyCard';
import { usePortfolio } from '@/portfolio2d/context';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/JourneySection.module.css';

const { journey } = PORTFOLIO2D_CONFIG;

/**
 * Journey: the career wing as a pinned horizontal track (oldest → now).
 * Vertical scroll slides the cards sideways; each card swings in from a
 * slight 3D angle and the progress rail fills as you travel.
 */
export function JourneySection() {
  const ref = useRef(null);
  const track = useRef(null);
  const { goTo3D } = usePortfolio();
  useSectionMotion(ref);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
      const slide = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      gsap.fromTo(`.${styles.fill}`, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${distance()}`, scrub: true } });
      gsap.utils.toArray('[data-journey-card]', root).forEach((card) => {
        gsap.fromTo(card, { rotateY: -24, z: -120, autoAlpha: 0.25 }, {
          rotateY: 0, z: 0, autoAlpha: 1, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left 95%', end: 'left 55%', scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={ref} className={styles.journey} aria-labelledby="p2-journey-title">
      <div className={styles.headRow} data-flight="in">
        <div>
          <h2 id="p2-journey-title" className={ui.title} data-lay><LivingText>Career & education</LivingText></h2>
        </div>
        <span className={styles.rail} aria-hidden="true"><span className={styles.fill} /></span>
      </div>
      <ol ref={track} className={styles.track} style={{ '--card-w': `${journey.cardWidthVw}vw`, '--card-w-m': `${journey.mobileCardWidthVw}vw`, '--gap': `${journey.gapPx}px` }}>
        {TIMELINE.map((e, i) => <JourneyCard key={e.id} entry={e} index={i} total={TIMELINE.length} onTeleport={goTo3D} />)}
      </ol>
    </section>
  );
}
