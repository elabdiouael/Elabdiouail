import ary from './ary';
import en from './en';
import fr from './fr';

export const UI = { ary, fr, en };

/** Languages offered at the entrance, as each one names itself. `tag` = for screen readers and hyphenation. */
export const LANGUAGES = [
  { code: 'ary', name: 'Darija', tag: 'ary-Latn' },
  { code: 'fr', name: 'Français', tag: 'fr' },
  { code: 'en', name: 'English', tag: 'en' },
];

/** 'Next: {name}' + { name: 'Cinema' } → 'Next: Cinema'. */
export const fillIn = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
