'use client';

import { useEffect, useState } from 'react';
import { getDeviceProfile } from '@/lib/deviceProfile';
import { useGameStore } from '@/store/useGameStore';

/** What this device can run. `hasWebGL` = WebGL 2, the minimum of the 3D museum. */
export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    isReady: false,
    hasWebGL: true,
    isTouch: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const { webgl2, isTouch, tier } = getDeviceProfile();
    useGameStore.getState().suggestQuality(tier);

    const sync = () => setCapabilities({ isReady: true, hasWebGL: webgl2, isTouch, prefersReducedMotion: motionQuery.matches });
    sync();
    motionQuery.addEventListener('change', sync);
    return () => motionQuery.removeEventListener('change', sync);
  }, []);

  return capabilities;
}
