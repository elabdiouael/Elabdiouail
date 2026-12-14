'use client';

import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE } from '@/data/cv';
import { usePortfolio } from '../context';
import { KineticText } from './KineticText';
import { Magnetic } from './Magnetic';
import { Monogram } from './Monogram';
import { MoodSwitch } from './MoodSwitch';
import { SoundSwitch } from './SoundSwitch';
import styles from './Navbar.module.css';

const LINKS = PORTFOLIO2D_CONFIG.sections.slice(1);

/** Floating frosted-glass navbar: monogram, kinetic links, atmosphere, sound, ⌘K and the 3D portal. */
export function Navbar({ hasWebGL }) {
  const { openPalette, goTo3D } = usePortfolio();
  return (
    <header className={styles.bar}>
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
        <button type="button" className={styles.kbd} onClick={openPalette} aria-label="Open command palette (Ctrl or Command + K)" data-cursor="COMMANDS">
          <span aria-hidden="true">⌘K</span>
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
