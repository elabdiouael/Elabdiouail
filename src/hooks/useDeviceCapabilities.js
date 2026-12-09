'use client';

import { useEffect, useState } from 'react';

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return true;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function detectTouchDevice() {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)')?.matches;
  return Boolean(coarse || navigator.maxTouchPoints > 0);
}

export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    isReady: false,
    hasWebGL: true,
    isTouch: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const sync = () => {
      setCapabilities({
        isReady: true,
        hasWebGL: detectWebGLSupport(),
        isTouch: detectTouchDevice(),
        prefersReducedMotion: motionQuery.matches,
      });
    };

    sync();

    motionQuery.addEventListener('change', sync);
    pointerQuery.addEventListener('change', sync);

    return () => {
      motionQuery.removeEventListener('change', sync);
      pointerQuery.removeEventListener('change', sync);
    };
  }, []);

  return capabilities;
}
