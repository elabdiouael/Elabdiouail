import { ARABIC } from '@/data/robot/speech/arabic';
import { DARIJA } from '@/data/robot/speech/darija';
import { ENGLISH } from '@/data/robot/speech/english';
import { FRENCH } from '@/data/robot/speech/french';
import { compileRules, readWord } from './readWord';

const LANGUAGES = { ary: DARIJA, ar: ARABIC, fr: FRENCH, en: ENGLISH };
const compiled = new Map();

function rulesOf(language) {
  if (!compiled.has(language)) compiled.set(language, compileRules(LANGUAGES[language].rules));
  return compiled.get(language);
}

/** Numbers up to ten have a name, longer ones are read digit by digit, as a machine would. */
function readNumber(digits, names) {
  return names[Number(digits)] ?? [...digits].map((d) => names[d]).join(' ');
}

function readToken(token, language) {
  const { words, numbers } = LANGUAGES[language];
  if (Object.prototype.hasOwnProperty.call(words, token)) return words[token];
  if (/^\d+$/.test(token)) return readNumber(token, numbers);
  return readWord(token, rulesOf(language));
}

/** A sentence in the codes of sounds.js: words parted by blanks, breaths by commas and full stops. */
export function toSounds(text, language) {
  const known = LANGUAGES[language] ? language : 'en';
  return text.toLowerCase().replace(/[’'-]/g, ' ').split(/([\s,;:.!?؟،…()]+)/).map((part, i) => {
    if (i % 2 === 0) return part.replace(/[^\p{L}\p{M}\d]/gu, '') ? readToken(part.replace(/[^\p{L}\p{M}\d]/gu, ''), known) : '';
    if (/[.!?؟…]/.test(part)) return '.';
    return /[,;:،()]/.test(part) ? ',' : ' ';
  }).join('');
}
