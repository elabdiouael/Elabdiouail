'use client';

import { useEffect } from 'react';
import { useText } from '@/hooks/useText';
import { setAmbientSound } from '@/lib/ambientSoundscape';
import { useGameStore } from '@/store/useGameStore';
import styles from './SoundToggle.module.css';

/** Ambient gallery soundscape switch (muted by default; also on the M key). */
export function SoundToggle() {
  const { sound } = useText();
  const soundOn = useGameStore((s) => s.soundOn);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const phase = useGameStore((s) => s.phase);
  const isClassicView = useGameStore((s) => s.isClassicView);

  useEffect(() => {
    setAmbientSound(soundOn && !isClassicView);
  }, [soundOn, isClassicView]);

  if (phase === 'start' || isClassicView) return null;

  return (
    <button
      type="button"
      className={`${styles.toggle} ${soundOn ? styles.on : ''}`}
      onClick={toggleSound}
      aria-pressed={soundOn}
      aria-label={soundOn ? sound.off : sound.on}
      title={soundOn ? sound.off : sound.on}
    >
      <span aria-hidden="true">{soundOn ? '♪' : '♪̸'}</span>
      <kbd className={styles.kbd}>M</kbd>
    </button>
  );
}
