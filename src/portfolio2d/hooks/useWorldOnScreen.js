'use client';

import { useEffect, useState } from 'react';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { gsap } from '@/portfolio2d/motion/gsap';

/** Index of the world on screen: it changes the moment you walk through the last frame. `fallback` = the chapter being read, until the voyage draws. */
export function useWorldOnScreen(fallback) {
  const [world, setWorld] = useState(null);
  useEffect(() => {
    const look = () => setWorld(stageState.ready ? stageState.world : null);
    gsap.ticker.add(look);
    return () => gsap.ticker.remove(look);
  }, []);
  return world ?? fallback;
}
