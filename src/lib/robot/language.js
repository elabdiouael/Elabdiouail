/** Text helpers of the robot's brain: normalizing and guessing the language. */

/** Lower case, no accents, punctuation → spaces, padded so words can be matched whole. */
export function normalize(text) {
  const flat = String(text).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  return ` ${flat} `;
}

const WORDS = {
  ary: ['wach', 'wash', 'chno', 'chnou', 'chkoun', 'chkon', 'kifach', 'kifah', 'fin', 'fayn', 'bghit', 'bghiti', 'dyal', 'dyalo', 'dyali', 'had', 'hadchi', 'salam', 'slm', 'labas', 'chhal', 'nta', 'nti', 'rah', 'ana', 'li', 'chi', 'kayn', 'mezyan', 'zwin', 'khouya', 'khoya', 'bslama', 'chokran', 'safi', 'daba', 'smitek', 'liya', 'lik', 'beddel', 'werrini', 'dewwerni', 'nsewwer', 'sowel', 'memell', 'mellit', 'bezaf', 'zid', 'wakha', 'khouk', 'mnin', 'bach', '3tini', 'goul', 'wla', 'taman'],
  fr: ['le', 'la', 'les', 'un', 'une', 'des', 'du', 'est', 'qui', 'que', 'quoi', 'quel', 'quelle', 'je', 'tu', 'vous', 'il', 'veux', 'voudrais', 'avec', 'pour', 'dans', 'sur', 'combien', 'comment', 'bonjour', 'salut', 'merci', 'projet', 'projets', 'et', 'mon', 'ton', 'son', 'ou', 'pouvez', 'peux', 'parle', 'moi', 'de', 'bien', 'oui', 'non', 'ce', 'aider', 'montre', 'ca', 'quels', 'quelles', 'ses', 'sont', 'au', 'aux', 'pas', 'plus', 'quand', 'pourquoi', 'faire', 'fais', 'avez', 'suis'],
  en: ['the', 'is', 'are', 'what', 'who', 'how', 'where', 'you', 'your', 'i', 'want', 'he', 'his', 'does', 'do', 'can', 'me', 'a', 'an', 'to', 'show', 'tell', 'about', 'hello', 'hi', 'thanks', 'and', 'my', 'this', 'it', 'there', 'which', 'why', 'when', 'that', 'some', 'take', 'please', 'of', 'in', 'on', 'for', 'with'],
};
/** Darija digits inside a word: 3lach, 7it, ma3ndich. */
const DARIJA_DIGITS = /[a-z][3579][a-z]|\s[379][a-z]{2}/;
/** Darija verbs: kaydir, katfhem, kanchouf. */
const DARIJA_VERBS = / ka[ytn][a-z0-9]{3,}/;

/** 'en' | 'fr' | 'ary' | 'ar', or null when the text gives no hint. */
export function detectLanguage(raw) {
  if (/[\u0600-\u06ff]/.test(raw)) return 'ar';
  const text = normalize(raw);
  // "La" alone is as much Darija for no as it is French.
  if (text === ' la ') return null;
  const score = Object.fromEntries(Object.entries(WORDS).map(([lang, list]) => [lang, list.filter((w) => text.includes(` ${w} `)).length]));
  // Darija borrows half its nouns from French, never the other way round.
  score.ary *= 2;
  if (DARIJA_DIGITS.test(text)) score.ary += 2;
  if (DARIJA_VERBS.test(text)) score.ary += 2;
  const [lang, best] = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
  return best > 0 ? lang : null;
}

/** The browser's language, for questions such as "Docker?". */
export function browserLanguage() {
  const tag = typeof navigator === 'undefined' ? 'en' : navigator.language || 'en';
  return tag.startsWith('fr') ? 'fr' : tag.startsWith('ar') ? 'ar' : 'en';
}
