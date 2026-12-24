import { normalize } from '@/lib/robot/language';

/**
 * One spelling for the many ways a word gets typed: ch7al / chhal / sh7al,
 * mout7af / mot7af, الموقع / موقع. Applied to the question and to the knowledge alike.
 */
function fold(word) {
  if (/^\d+$/.test(word)) return word;
  if (/[\u0600-\u06ff]/.test(word)) return word.replace(/ة$/, 'ه').replace(/ى$/, 'ي').replace(/^ال(?=..)/, '');
  return word.replace(/qu/g, 'k').replace(/sh/g, 'ch').replace(/7/g, 'h').replace(/9/g, 'q').replace(/5/g, 'kh').replace(/ou|u/g, 'o').replace(/y/g, 'i').replace(/(.)\1+/g, '$1');
}

/** Darija articles that people glue or drop at will. */
const FILLER = new Set(['l', 'd']);

/** Question or keyword → folded words. */
export const toWords = (text) => normalize(text).trim().split(' ').filter((w) => w && !FILLER.has(w)).map(fold);

/** Same word but for a typo: one slip from 5 letters, two from 9, never on the first letter. */
export function isTypo(a, b) {
  const longest = Math.max(a.length, b.length);
  const allowed = longest >= 9 ? 2 : longest >= 5 ? 1 : 0;
  if (!allowed || a[0] !== b[0] || Math.abs(a.length - b.length) > allowed) return false;
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  let beforePrevious = null;
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], beforePrevious[j - 2] + 1);
    }
    [beforePrevious, previous] = [previous, row];
  }
  return previous[b.length] <= allowed;
}

export const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
export const list = (items) => items.join(', ');
