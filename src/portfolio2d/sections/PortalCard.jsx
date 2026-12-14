'use client';

import { useRef } from 'react';
import { MOOD_CONFIG } from '@/config/mood.config';
import { useMoodStore } from '@/store/useMoodStore';
import { ArrowRightIcon } from '../components/icons';
import { usePortfolio } from '../context';
import { useSpotlight } from '../hooks/usePointerFx';
import { KhatamStar } from '../zellige/KhatamStar';
import styles from './CvContactSection.module.css';

/** Closing full-width portal into the museum, showing the atmosphere it will open in. */
export function PortalCard({ hasWebGL }) {
  const ref = useRef(null);
  const mood = useMoodStore((s) => s.mood);
  const { goTo3D } = usePortfolio();
  useSpotlight(ref);
  return (
    <button
      ref={ref}
      type="button"
      className={styles.portal}
      onClick={() => goTo3D(null)}
      disabled={!hasWebGL}
      data-cursor="ENTER 3D"
    >
      <span className={styles.portalStar} aria-hidden="true"><KhatamStar size={120} sixteen /></span>
      <span className={styles.portalCopy}>
        <span className={styles.portalMood}>Atmosphere · {MOOD_CONFIG.moods[mood]?.label}</span>
        <span className={styles.portalTitle}>Step inside the living 3D museum <ArrowRightIcon size={28} /></span>
        <span className={styles.portalHint}>
          {hasWebGL ? 'Walk the atrium, the career wing and the project cinema — WASD to move, E to inspect, L to change the light.' : 'The 3D museum needs WebGL, which this browser does not provide.'}
        </span>
      </span>
    </button>
  );
}
