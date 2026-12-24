'use client';

import { useEffect } from 'react';
import { VOYAGE } from '@/config/voyage.config';

/** Panels are the deep colour of the sky, a step toward its middle colour. */
const SURFACE = '22%';
const GLASS = '84%';

/**
 * Lends the page the colours of the world on screen: its deep sky behind and in the panels, its
 * accent for links, buttons and highlights. The tokens are registered colours, so they cross-fade.
 */
export function useWorldTheme(rootRef, chapterId) {
  useEffect(() => {
    const { sky, accent } = VOYAGE.worlds[chapterId];
    const { style } = rootRef.current;
    style.setProperty('--p2-bg', sky[0]);
    style.setProperty('--p2-surface', `color-mix(in srgb, ${sky[0]}, ${sky[1]} ${SURFACE})`);
    style.setProperty('--p2-glass', `color-mix(in srgb, ${sky[0]} ${GLASS}, transparent)`);
    style.setProperty('--p2-brass', accent);
    style.setProperty('--p2-on-accent', sky[0]);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', sky[0]);
    // What a phone shows past the ends of the page, when you pull it too far.
    document.documentElement.style.backgroundColor = sky[0];
    return () => document.documentElement.style.removeProperty('background-color');
  }, [rootRef, chapterId]);
}
