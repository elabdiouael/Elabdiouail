'use client';

import { LANGUAGES } from '@/data/ui';
import { useText } from '@/hooks/useText';
import { useLanguageStore } from '@/store/useLanguageStore';
import { Segmented } from './Segmented';

const OPTIONS = LANGUAGES.map((l) => [l.code, l.name]);

/** Menu switch: the language of the interface and of Zelli. */
export function LanguageToggle() {
  const { menu } = useText();
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  return <Segmented label={menu.language} options={OPTIONS} value={language} onPick={setLanguage} />;
}
