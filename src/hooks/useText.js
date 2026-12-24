'use client';

import { UI } from '@/data/ui';
import { useLanguageStore } from '@/store/useLanguageStore';

/** The interface texts in the visitor's language: `t.menu.resume`. */
export function useText() {
  return UI[useLanguageStore((s) => s.language)];
}
