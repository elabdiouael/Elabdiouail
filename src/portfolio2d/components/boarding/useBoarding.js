'use client';

import { useState } from 'react';
import { BOARDING } from '@/data/chapterContent';
import { chooseMotion } from '@/lib/motionChoice';
import { switchSound, useFeelStore } from '@/portfolio2d/feel/feelStore';
import { allowSensors, asksFirst, canTilt, canVibrate } from '@/portfolio2d/feel/sensors';
import { FEEL } from '@/config/feel.config';
import { useMotionPrefs } from '@/portfolio2d/hooks/useMotionPrefs';

const OFF = { motion: false, tilt: false, sound: false, haptics: false };

/** The switches this phone can offer, what is picked, and what happens when the visitor says yes or no. */
export function useBoarding() {
  const { asked, reduced } = useMotionPrefs();
  const answered = useFeelStore((s) => s.answered);
  const kept = useFeelStore();
  const offers = [asked && 'motion', canTilt() && 'tilt', 'sound', canVibrate() && 'haptics'].filter(Boolean);
  const [picks, setPicks] = useState(() => (answered ? { motion: !reduced, tilt: kept.tilt, sound: kept.sound, haptics: kept.haptics } : { motion: true, tilt: true, sound: true, haptics: true }));
  const flip = (name) => setPicks((p) => ({ ...p, [name]: !p[name] }));

  const settle = async (wanted) => {
    const has = (name) => offers.includes(name) && wanted[name];
    // Sound and sensors must be asked for by the tap itself, before anything is waited for.
    switchSound(has('sound'));
    if (has('haptics')) navigator.vibrate(FEEL.vibrate.open);
    const tilt = has('tilt') && (await allowSensors()) === true;
    useFeelStore.getState().choose({ tilt, sound: has('sound'), haptics: has('haptics') }, has('tilt') && !tilt ? BOARDING.refused : null);
    if (asked) chooseMotion(has('motion') ? 'on' : null); // sets the page up anew when it changes
  };

  return { offers, picks, flip, asksFirst: offers.includes('tilt') && picks.tilt && asksFirst(), accept: () => settle(picks), decline: () => settle(OFF) };
}
