'use client';

import { MOOD_CONFIG } from '@/config/mood.config';
import { useMoodStore } from '@/store/useMoodStore';
import styles from '@/portfolio2d/components/button/MoodSwitch.module.css';

const ICONS = {
  morning: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  golden: <><path d="M17 18a5 5 0 0 0-10 0" /><path d="M12 9V3M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1" /></>,
  night: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
};

/** 3-way atmosphere switch (Morning / Golden Hour / Night Museum), shared with the 3D museum's L key. */
export function MoodSwitch() {
  const mood = useMoodStore((s) => s.mood);
  const setMood = useMoodStore((s) => s.setMood);
  const index = MOOD_CONFIG.order.indexOf(mood);

  return (
    <div className={styles.switch} role="radiogroup" aria-label="Atmosphere" style={{ '--i': index }}>
      <span className={styles.thumb} aria-hidden="true" />
      {MOOD_CONFIG.order.map((key) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={mood === key}
          className={styles.option}
          onClick={() => setMood(key)}
          title={MOOD_CONFIG.moods[key].label}
          data-cursor={MOOD_CONFIG.moods[key].label.toUpperCase()}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONS[key]}
          </svg>
          <span className="srOnly">{MOOD_CONFIG.moods[key].label}</span>
        </button>
      ))}
    </div>
  );
}
