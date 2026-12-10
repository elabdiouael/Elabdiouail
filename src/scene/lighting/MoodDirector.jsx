'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MOOD_CONFIG } from '@/config/mood.config';
import { blendMood, currentMood, moodSnapshot, moodState } from '@/lib/moodState';
import { requestShadowRefresh } from '@/lib/shadowRefresh';
import { useMoodStore } from '@/store/useMoodStore';

const ease = (t) => t * t * (3 - 2 * t);

/**
 * Cross-fades the live moodState toward the selected atmosphere over
 * MOOD_CONFIG.crossfadeSeconds, refreshing the cached sun shadow while it moves.
 */
export function MoodDirector() {
  const mood = useMoodStore((s) => s.mood);
  const fade = useRef({ from: null, to: null, t: 1 });

  useEffect(() => {
    useMoodStore.getState().hydrate();
  }, []);

  useEffect(() => {
    fade.current = { from: currentMood(), to: moodSnapshot(mood), t: 0 };
    moodState.fading = true;
  }, [mood]);

  useFrame((_, delta) => {
    const f = fade.current;
    if (f.t >= 1 || !f.to) return;
    f.t = Math.min(1, f.t + delta / MOOD_CONFIG.crossfadeSeconds);
    blendMood(f.from, f.to, ease(f.t));
    moodState.fading = f.t < 1;
    requestShadowRefresh(2);
  });

  return null;
}
