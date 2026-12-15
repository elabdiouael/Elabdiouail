'use client';

import { useEffect, useLayoutEffect } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useMoodStore } from '@/store/useMoodStore';

/**
 * Writes the 2D theme's tokens (the fixed `theme`, else the museum mood) as CSS custom properties on the 2D root
 * (registered with @property in globals.css, so they cross-fade), and keeps
 * <html> in 2D scroll mode while the portfolio is mounted.
 */
export function useMoodTheme(rootRef) {
  const stored = useMoodStore((s) => s.mood);
  const mood = PORTFOLIO2D_CONFIG.theme ?? stored;

  useEffect(() => {
    useMoodStore.getState().hydrate();
    document.documentElement.classList.add('mode2d');
    return () => document.documentElement.classList.remove('mode2d');
  }, []);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    Object.entries(PORTFOLIO2D_CONFIG.moods[mood]).forEach(([k, v]) => el.style.setProperty(k, v));
    el.dataset.mood = mood;
    // First paint applies the stored mood instantly; later changes cross-fade.
    if (!el.dataset.ready) requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.ready = '1')));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PORTFOLIO2D_CONFIG.moods[mood]['--p2-bg']);
  }, [rootRef, mood]);

  return mood;
}
