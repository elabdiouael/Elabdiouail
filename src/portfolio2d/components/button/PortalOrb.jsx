'use client';

import { MOOD_CONFIG } from '@/config/mood.config';
import { useMoodStore } from '@/store/useMoodStore';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { usePortfolio } from '@/portfolio2d/context';
import { KhatamStar } from '@/portfolio2d/components/brand/zellige/KhatamStar';
import styles from '@/portfolio2d/sections/ContactSection.module.css';

/** Giant magnetic orb that wipes into the 3D museum, showing the atmosphere it will open in. */
export function PortalOrb() {
  const mood = useMoodStore((s) => s.mood);
  const { goTo3D } = usePortfolio();
  return (
    <div id="finale" className={styles.portalWrap} data-fade>
      <p className={styles.portalLead}>Or step inside the living <em>3D museum</em> — walk the atrium, the career wing and the project cinema.</p>
      <Magnetic>
        <button type="button" className={styles.orb} onClick={() => goTo3D(null)} data-cursor="ENTER 3D">
          <span className={styles.orbStar} aria-hidden="true"><KhatamStar size={92} /></span>
          <span className={styles.orbLabel}>Enter</span>
          <span className={styles.orbMood}>{MOOD_CONFIG.moods[mood]?.label}</span>
        </button>
      </Magnetic>
    </div>
  );
}
