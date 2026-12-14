'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { usePortfolio } from '@/portfolio2d/context';
import { KineticText } from '@/portfolio2d/components/animation/KineticText';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { Monogram } from '@/portfolio2d/components/brand/Monogram';
import { MenuIcon } from '@/portfolio2d/components/brand/icons';
import { MoodSwitch } from '@/portfolio2d/components/button/MoodSwitch';
import { SoundSwitch } from '@/portfolio2d/components/button/SoundSwitch';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import styles from '@/portfolio2d/components/navigation/Navbar.module.css';

const LINKS = PORTFOLIO2D_CONFIG.sections.slice(1).filter((s) => s.nav !== false);

/** Floating frosted-glass navbar (hides on scroll down): monogram, kinetic links, atmosphere, sound, ⌘K and the 3D portal. */
export function Navbar({ hasWebGL }) {
  const { openPalette, goTo3D } = usePortfolio();
  const bar = useRef(null);

  // Slides away while scrolling down, comes back on the way up.
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (bar.current) bar.current.dataset.hidden = self.direction === 1 && self.scroll() > 240 && !bar.current.contains(document.activeElement) ? 'true' : '';
      },
    });
    return () => st.kill();
  }, []);

  return (
    <header ref={bar} className={styles.bar}>
      <a href="#atrium" className={styles.brand} aria-label={`${PROFILE.name} — back to top`}>
        <Monogram />
        <span className={styles.brandName}>{PROFILE.name}</span>
      </a>
      <nav className={styles.links} aria-label="Sections">
        {LINKS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={styles.link}>
            <KineticText text={s.label} />
          </a>
        ))}
      </nav>
      <div className={styles.tools}>
        <MoodSwitch />
        <SoundSwitch />
        <button type="button" className={styles.kbd} onClick={openPalette} aria-label="Open menu and command palette (Ctrl or Command + K)" data-cursor="COMMANDS">
          <span className={styles.kbdKeys} aria-hidden="true">⌘K</span>
          <span className={styles.kbdMenu} aria-hidden="true"><MenuIcon size={18} /></span>
        </button>
        {hasWebGL && (
          <Magnetic>
            <button type="button" className={styles.portal} onClick={() => goTo3D(null)} data-cursor="ENTER 3D">
              <KineticText text="Enter 3D Museum" />
            </button>
          </Magnetic>
        )}
      </div>
    </header>
  );
}
