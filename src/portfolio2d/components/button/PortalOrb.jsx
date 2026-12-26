'use client';

import { MOOD_CONFIG } from '@/config/mood.config';
import { useMoodStore } from '@/store/useMoodStore';
import { Magnetic } from '@/portfolio2d/components/button/Magnetic';
import { usePortfolio } from '@/portfolio2d/context';
import { FloorplanMark } from '@/portfolio2d/components/brand/FloorplanMark';
import styles from '@/portfolio2d/sections/ContactSection.module.css';

/** Giant magnetic orb that wipes into the 3D museum, showing the atmosphere it will open in. */
export function PortalOrb() {
  const mood = useMoodStore((s) => s.mood);
  const { goTo3D } = usePortfolio();
  return (
    <div id="finale" className={styles.portalWrap}>
      <p className={styles.portalLead}>Or land, and walk through the 3D museum: the atrium, the career wing and the project cinema.</p>
      <Magnetic>
        <button type="button" className={styles.orb} onClick={() => goTo3D(null)} data-cursor="Enter 3D">
          <span className={styles.orbPlan} aria-hidden="true"><FloorplanMark width={150} /></span>
          <span className={styles.orbLabel}>Enter</span>
          <span className={styles.orbMood}>{MOOD_CONFIG.moods[mood]?.label}</span>
        </button>
      </Magnetic>
    </div>
  );
}
