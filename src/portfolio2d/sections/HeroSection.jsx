'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { usePortfolio } from '../context';
import { CvLink } from '../components/CvLink';
import { KineticText } from '../components/KineticText';
import { LiveClock } from '../components/LiveClock';
import { Magnetic } from '../components/Magnetic';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SebkaLattice } from '../zellige/SebkaLattice';
import motion from '../components/motion.module.css';
import ui from './section.module.css';
import styles from './HeroSection.module.css';

const HeroZellige3D = dynamic(() => import('../webgl/HeroZellige3D'), { ssr: false });

/** Atrium statement: monumental split-line name, telemetry, CTAs and the zellige medallion. */
export function HeroSection({ hasWebGL }) {
  const ref = useRef(null);
  const { goTo3D } = usePortfolio();
  useScrollReveal(ref);
  const [first, ...rest] = PROFILE.name.split(' ');

  return (
    <section id="atrium" ref={ref} className={`${ui.section} ${styles.hero}`} aria-labelledby="p2-hero-name">
      <SebkaLattice className={styles.lattice} />
      <div className={`${ui.inner} ${styles.grid} ${motion.reveal}`} data-reveal>
        <div className={styles.copy}>
          <p className={styles.telemetry} data-stagger>
            <span>{PROFILE.location.toUpperCase()}</span>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO2D_CONFIG.telemetry.coords}</span>
            <span aria-hidden="true">·</span>
            <LiveClock />
          </p>
          <h1 id="p2-hero-name" className={styles.name}>
            <span className={styles.line} data-stagger>{first}</span>
            <span className={`${styles.line} ${styles.accentLine}`} data-stagger>{rest.join(' ')}</span>
          </h1>
          <p className={styles.title} data-stagger>{PROFILE.title}</p>
          <p className={styles.summary} data-stagger>{PROFILE.summary}</p>
          <p className={styles.available} data-stagger>
            <span className={styles.pulse} aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <div className={styles.ctas} data-stagger>
            <Magnetic>
              <a href="#exhibits" className={ui.btn} data-cursor="EXHIBITS"><KineticText text="Explore exhibits" /></a>
            </Magnetic>
            {hasWebGL && (
              <Magnetic>
                <button type="button" className={ui.btnGhost} onClick={() => goTo3D(null)} data-cursor="ENTER 3D">
                  <KineticText text="Walk in the 3D museum" />
                </button>
              </Magnetic>
            )}
            <CvLink className={ui.link} />
          </div>
        </div>
        <div className={styles.stage} data-stagger>
          {hasWebGL && <HeroZellige3D className={styles.medallion} />}
          <span className={styles.caption}>Glazed zellige · khatam medallion · drag to turn</span>
        </div>
      </div>
    </section>
  );
}
