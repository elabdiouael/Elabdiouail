'use client';

import { useEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useGameStore } from '@/store/useGameStore';
import { useMoodStore } from '@/store/useMoodStore';

const typing = (el) => el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** ⌘K / Ctrl+K palette, M sound, L atmosphere (same keys as the 3D museum). */
export function useSiteKeys({ togglePalette }) {
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === PORTFOLIO2D_CONFIG.motion.paletteHotkey) {
        e.preventDefault();
        togglePalette();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || typing(document.activeElement)) return;
      if (e.code === 'KeyM') useGameStore.getState().toggleSound();
      if (e.code === 'KeyL') useMoodStore.getState().cycleMood();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePalette]);
}
