'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE, SKILL_PILLARS } from '@/data/cv';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import { Marquee } from '@/portfolio2d/components/animation/Marquee';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/AboutSection.module.css';

const ALL_SKILLS = SKILL_PILLARS.flatMap((p) => p.items);

/** Counts every [data-count] up when it scrolls in. */
function useCounters(ref) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        el.textContent = '0';
        gsap.to(o, { v: end, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = Math.round(o.v)) });
      });
    }, root);
    return () => ctx.revert();
  }, [ref]);
}

/** About: statement, interactive focus rows, live counters and a velocity-reactive skills marquee. */
export function AboutSection() {
  const ref = useRef(null);
  useSectionMotion(ref);
  useCounters(ref);
  return (
    <section id="about" ref={ref} className={`${ui.section} ${styles.about}`} aria-labelledby="p2-about-title">
      <div className={`${ui.inner} ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={ui.index} data-fade>01 — About</span>
          <h2 id="p2-about-title" className={ui.title} data-split="words">From the database schema to the <em>last pixel.</em></h2>
          <p className={ui.lead} data-fade="0.15">{PROFILE.summary} Based in {PROFILE.location}, working with teams in Morocco and France.</p>
          <ul className={styles.focus}>
            {PROFILE.focus.map((f, i) => (
              <li key={f} data-fade={0.1 * i}>
                <span className={styles.focusIndex}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.focusLabel}>{f}</span>
                <span className={styles.focusBar} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
        <dl className={styles.metrics}>
          {PORTFOLIO2D_CONFIG.metrics.map((m, i) => (
            <div key={m.label} className={styles.metric} data-fade={0.1 * i}>
              <dd><span data-count={m.value}>{m.value}</span>{m.suffix}</dd>
              <dt>{m.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.bands} aria-label="Technologies">
        <Marquee className={styles.band} items={ALL_SKILLS} renderItem={(s) => <><span className={styles.bandText}>{s}</span><span className={styles.sep} aria-hidden="true">✦</span></>} />
        <Marquee className={`${styles.band} ${styles.bandOutline}`} reverse items={SKILL_PILLARS.map((p) => p.label)} renderItem={(s) => <><span className={styles.bandText}>{s}</span><span className={styles.sep} aria-hidden="true">✦</span></>} />
      </div>
    </section>
  );
}
