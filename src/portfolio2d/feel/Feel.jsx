'use client';

import { useEffect } from 'react';
import { FEEL } from '@/config/feel.config';
import { setAmbientSound } from '@/lib/ambientSoundscape';
import { usePortfolio } from '@/portfolio2d/context';
import { useFeelStore } from '@/portfolio2d/feel/feelStore';
import { useShake } from '@/portfolio2d/feel/useShake';
import { useTilt } from '@/portfolio2d/feel/useTilt';
import { useWakeOnTap } from '@/portfolio2d/feel/useWakeOnTap';
import { useMotionPrefs } from '@/portfolio2d/hooks/useMotionPrefs';
import { useGameStore } from '@/store/useGameStore';

/** Keeps what the visitor switched on for this phone running. */
export function Feel() {
  const { reduced } = useMotionPrefs();
  const { notify } = usePortfolio();
  const tilt = useFeelStore((s) => s.tilt);
  const notice = useFeelStore((s) => s.notice);
  const soundOn = useGameStore((s) => s.soundOn);
  useTilt(tilt && !reduced);
  useShake(tilt && !reduced);

  useWakeOnTap();

  // No sound from a tab that is out of sight.
  useEffect(() => {
    const follow = () => setAmbientSound(soundOn && !document.hidden);
    follow();
    document.addEventListener('visibilitychange', follow);
    return () => document.removeEventListener('visibilitychange', follow);
  }, [soundOn]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => {
      notify(notice);
      useFeelStore.setState({ notice: null });
    }, FEEL.noticeMs);
    return () => clearTimeout(timer);
  }, [notice, notify]);
  return null;
}
