'use client';

import { useEffect } from 'react';
import { setAmbientSound } from '@/lib/ambientSoundscape';
import { useGameStore } from '@/store/useGameStore';
import styles from '@/portfolio2d/components/navigation/Navbar.module.css';

/** Ambient gallery soundscape (shared `soundOn` with the museum; M toggles too). */
export function SoundSwitch() {
  const soundOn = useGameStore((s) => s.soundOn);
  const toggleSound = useGameStore((s) => s.toggleSound);

  useEffect(() => {
    setAmbientSound(soundOn);
    return () => setAmbientSound(false);
  }, [soundOn]);

  return (
    <button type="button" className={styles.icon} onClick={toggleSound} aria-pressed={soundOn} aria-label="Ambient sound (M)" title="Ambient sound (M)" data-cursor={soundOn ? 'MUTE' : 'SOUND'}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4Z" />
        {soundOn ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
      </svg>
    </button>
  );
}
