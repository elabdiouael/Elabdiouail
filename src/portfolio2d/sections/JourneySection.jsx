'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { TIMELINE } from '@/data/cv';
import { ArrowRightIcon } from '../components/icons';
import { usePortfolio } from '../context';
import { motionAllowed } from '../hooks/useMotionPrefs';
import { gsap } from '../motion/gsap';
import ui from './section.module.css';
import styles from './JourneySection.module.css';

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
      gsap.utils.toArray(`.${styles.card}`, root).forEach((card) => {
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
      <div className={styles.headRow}>
        <div>
          <span className={ui.index}>03 — Journey</span>
          <h2 id="p2-journey-title" className={styles.title}>Career <em>&amp;</em> education</h2>
        </div>
        <span className={styles.rail} aria-hidden="true"><span className={styles.fill} /></span>
      </div>
      <ol ref={track} className={styles.track} style={{ '--card-w': `${journey.cardWidthVw}vw`, '--card-w-m': `${journey.mobileCardWidthVw}vw`, '--gap': `${journey.gapPx}px` }}>
        {TIMELINE.map((e, i) => (
          <li key={e.id} id={e.id} className={styles.card} data-kind={e.kind}>
            <span className={styles.year} aria-hidden="true">{e.period.slice(0, 4)}</span>
            <div className={styles.meta}>
              <span className={styles.kind}>{e.kind}</span>
              <span className={styles.period}>{e.period}</span>
              <span className={styles.step}>{String(i + 1).padStart(2, '0')}/{String(TIMELINE.length).padStart(2, '0')}</span>
            </div>
            <h3 className={styles.role}>{e.role}</h3>
            <p className={styles.org}>{e.org}</p>
            <ul className={styles.highlights}>
              {e.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className={styles.foot}>
              <ul className={styles.stack} aria-label="Stack">
                {e.stack.map((s) => <li key={s} className={ui.chip}>{s}</li>)}
              </ul>
              <button type="button" className={styles.teleport} onClick={() => goTo3D(e.id)} data-cursor="TELEPORT">
                Plaque in 3D <ArrowRightIcon size={14} />
              </button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
