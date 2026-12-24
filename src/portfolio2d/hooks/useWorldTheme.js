'use client';

import { useEffect } from 'react';
import { VOYAGE } from '@/config/voyage.config';

/** Panels are the deep colour of the sky, a step toward its middle colour. Mixed here: older phones have no color-mix(). */
const SURFACE = 0.22;
const GLASS = 0.84;
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => channels(b).map((v, i) => Math.round(channels(a)[i] * (1 - t) + v * t)).join(', ');

/**
 * Lends the page the colours of the world on screen: its deep sky behind and in the panels, its
 * accent for links, buttons and highlights. The tokens are registered colours, so they cross-fade.
 */
export function useWorldTheme(rootRef, chapterId) {
  useEffect(() => {
    const { sky, accent } = VOYAGE.worlds[chapterId];
    const { style } = rootRef.current;
    style.setProperty('--p2-bg', sky[0]);
    style.setProperty('--p2-surface', `rgb(${mix(sky[0], sky[1], SURFACE)})`);
    style.setProperty('--p2-glass', `rgba(${channels(sky[0]).join(', ')}, ${GLASS})`);
    style.setProperty('--p2-brass', accent);
    style.setProperty('--p2-on-accent', sky[0]);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', sky[0]);
    // What a phone shows past the ends of the page, when you pull it too far.
    document.documentElement.style.backgroundColor = sky[0];
    return () => document.documentElement.style.removeProperty('background-color');
  }, [rootRef, chapterId]);
}
