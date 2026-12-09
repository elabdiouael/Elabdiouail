'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { useGameStore } from '@/store/useGameStore';
import styles from './Crosshair.module.css';

export function Crosshair() {
  const phase = useGameStore((s) => s.phase);
  const focusedId = useGameStore((s) => s.focusedId);
  const isClassicView = useGameStore((s) => s.isClassicView);

  if (phase !== 'explore' || isClassicView) {
    return null;
  }

  const exhibit = getExhibitById(focusedId);
  const isFocused = Boolean(exhibit);
  const accentStyle = exhibit?.accentColor ? { '--reticle-accent': exhibit.accentColor } : undefined;

  return (
    <div className={styles.wrapper} aria-hidden="true" style={accentStyle}>
      <span
        className={`${styles.reticle} ${isFocused ? styles.reticleActive : ''}`}
      />
      <span
        className={`${styles.prompt} ${isFocused ? styles.promptVisible : ''}`}
      >
        [E] {exhibitPrompt(exhibit)}
      </span>
    </div>
  );
}
