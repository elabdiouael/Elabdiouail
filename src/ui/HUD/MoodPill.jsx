'use client';

import { MOOD_CONFIG } from '@/config/mood.config';
import { useGameStore } from '@/store/useGameStore';
import { useMoodStore } from '@/store/useMoodStore';
import styles from './MoodPill.module.css';

/** Minimal line icons (lucide-style, inline: no extra dependency). */
const ICONS = {
  morning: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  golden: (
    <>
      <path d="M17 18a5 5 0 0 0-10 0" />
      <path d="M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1" />
    </>
  ),
  night: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
};

/** HUD pill showing the active time-of-day atmosphere; click or L to cycle. */
export function MoodPill() {
  const mood = useMoodStore((s) => s.mood);
  const cycleMood = useMoodStore((s) => s.cycleMood);
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);
  if (phase === 'start' || isClassicView) return null;
  const label = MOOD_CONFIG.moods[mood].label;

  return (
    <button type="button" className={styles.pill} onClick={cycleMood} aria-label={`Atmosphere: ${label}. Change (L)`} title="Change atmosphere (L)">
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ICONS[mood]}
      </svg>
      <span>{label}</span>
      <kbd className={styles.kbd}>L</kbd>
    </button>
  );
}
