/** Text helpers of the offline brain: normalizing, word matching, language guess. */

/** Lower case, no accents, punctuation → spaces, padded so words can be matched whole. */
export function normalize(text) {
  const flat = String(text).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  return ` ${flat} `;
}

/** Does padded `text` contain the word or phrase? `word*` matches a prefix. */
export function hasWord(text, word) {
  const prefix = word.endsWith('*');
  const core = normalize(prefix ? word.slice(0, -1) : word).trimEnd();
  return core.trim() !== '' && text.includes(prefix ? core : `${core} `);
}

const WORDS = {
  ary: ['wach', 'wash', 'chno', 'chnou', 'chkoun', 'chkon', 'kifach', 'kifah', 'fin', 'fayn', 'bghit', 'bghiti', 'dyal', 'dyalo', 'dyali', 'had', 'hadchi', 'salam', 'slm', 'labas', 'chhal', 'nta', 'nti', 'rah', 'ana', 'li', 'chi', 'kayn', 'mezyan', 'zwin', 'khouya', 'khoya', 'bslama', 'chokran', 'safi', 'daba', 'smitek', 'liya', 'lik', 'kay3ref'],
  fr: ['le', 'la', 'les', 'un', 'une', 'des', 'du', 'est', 'qui', 'que', 'quoi', 'quel', 'quelle', 'je', 'tu', 'vous', 'il', 'veux', 'voudrais', 'avec', 'pour', 'dans', 'sur', 'combien', 'comment', 'bonjour', 'salut', 'merci', 'projet', 'projets', 'et', 'mon', 'ton', 'son', 'ou', 'pouvez', 'peux', 'parle', 'moi', 'de', 'bien', 'oui', 'non', 'ce', 'aider', 'montre'],
  en: ['the', 'is', 'are', 'what', 'who', 'how', 'where', 'you', 'your', 'i', 'want', 'he', 'his', 'does', 'do', 'can', 'me', 'a', 'an', 'to', 'show', 'tell', 'about', 'hello', 'hi', 'thanks', 'and', 'my', 'this'],
};
/** Darija digits inside a word: 3lach, 7it, ma3ndich. */
const DARIJA_DIGITS = /[a-z][3579][a-z]|\s[379][a-z]{2}/;

/** 'en' | 'fr' | 'ary' | 'ar', or null when the text gives no hint. */
export function detectLanguage(raw) {
  if (/[\u0600-\u06ff]/.test(raw)) return 'ar';
  const text = normalize(raw);
  const score = Object.fromEntries(Object.entries(WORDS).map(([lang, list]) => [lang, list.filter((w) => text.includes(` ${w} `)).length]));
  if (DARIJA_DIGITS.test(text)) score.ary += 2;
  const [lang, best] = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
  return best > 0 ? lang : null;
}

/** The browser's language, for questions such as "Docker?". */
export function browserLanguage() {
  const tag = typeof navigator === 'undefined' ? 'en' : navigator.language || 'en';
  return tag.startsWith('fr') ? 'fr' : tag.startsWith('ar') ? 'ar' : 'en';
}
