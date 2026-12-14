'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { CountUp } from '../components/CountUp';
import { KineticText } from '../components/KineticText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ZelligeFrieze } from '../zellige/ZelligeFrieze';
import motion from '../components/motion.module.css';
import ui from './section.module.css';
import styles from './AboutSection.module.css';

const MuseumArtifactPreview = dynamic(() => import('../webgl/MuseumArtifactPreview'), { ssr: false });
const ZelligeReliefStrip = dynamic(() => import('../webgl/ZelligeReliefStrip'), { ssr: false });

/** Asymmetric editorial About: statement, focus areas, live metrics, museum artifact and the zellige ribbon. */
export function AboutSection({ hasWebGL }) {
  const ref = useRef(null);
  useScrollReveal(ref);
  return (
    <section id="about" ref={ref} className={ui.section} aria-labelledby="p2-about-title">
      <div className={`${ui.inner} ${styles.grid} ${motion.reveal}`} data-reveal>
        <div className={styles.copy}>
          <span className={ui.index} data-stagger><KineticText mode="decode" text="02 // ABOUT" /></span>
          <h2 id="p2-about-title" className={ui.title} data-stagger>From the PostgreSQL schema to the pixel.</h2>
          <p className={ui.lead} data-stagger>{PROFILE.summary}</p>
          <ul className={styles.focus} data-stagger>
            {PROFILE.focus.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <dl className={styles.metrics} data-stagger>
            {PORTFOLIO2D_CONFIG.metrics.map((m) => (
              <div key={m.label} className={styles.metric}>
                <dt>{m.label}</dt>
                <dd><CountUp value={m.value} suffix={m.suffix} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className={`${ui.card} ${styles.showcase}`} data-stagger>
          {hasWebGL ? <MuseumArtifactPreview className={styles.artifact} /> : <div className={styles.artifact} />}
          <figcaption className={styles.caption}>
            <span>Atrium · Exhibit 00</span>
            <span>Marble bust — the same object stands in the 3D museum</span>
          </figcaption>
        </figure>
      </div>
      <div className={styles.ribbon}>
        <ZelligeFrieze />
        {hasWebGL && <ZelligeReliefStrip className={styles.relief} />}
        <ZelligeFrieze />
      </div>
    </section>
  );
}
