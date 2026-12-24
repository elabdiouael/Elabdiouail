import { isTypo, toWords } from './text';

/** Points for a keyword of one, two, three... words; a longer phrase says more. */
const POINTS = [0, 2, 3.4, 4.8, 6];
const HINT = 0.8;
const TYPO = 0.7;
/** Every word of the knowledge: "booking" is one of them, so it cannot be "boring" misspelled. */
const KNOWN = new Set();

/** `word*` matches a prefix, `~word` is only a hint, several words match in a row. */
export function compile(keywords) {
  return keywords.map((raw) => {
    const hint = raw.startsWith('~');
    const prefix = raw.endsWith('*');
    const words = toWords(raw.replace(/^~|\*$/g, ''));
    words.forEach((w) => KNOWN.add(w));
    return { words, prefix, points: hint ? HINT : POINTS[Math.min(words.length, POINTS.length - 1)] };
  }).filter((k) => k.words.length);
}

/** 1 = exact, less = with a typo, 0 = absent. */
function presence(asked, { words, prefix }) {
  let best = 0;
  for (let at = 0; at + words.length <= asked.length; at += 1) {
    let quality = 1;
    for (let i = 0; i < words.length && quality; i += 1) {
      const said = asked[at + i];
      const open = prefix && i === words.length - 1;
      if (said === words[i] || (open && said.startsWith(words[i]))) continue;
      quality = !KNOWN.has(said) && isTypo(said, words[i]) ? quality * TYPO : 0;
    }
    best = Math.max(best, quality);
  }
  return best;
}

/** How strongly the question calls for these compiled keywords: the best one counts, the others confirm. */
export function score(asked, keywords) {
  let best = 0;
  let sum = 0;
  for (const keyword of keywords) {
    const points = keyword.points * presence(asked, keyword);
    sum += points;
    best = Math.max(best, points);
  }
  return best + (sum - best) * 0.25;
}

/** Highest-scoring entry of `entries` ([{ keywords, weight }]) as { entry, points }. The first wins a tie. */
export function strongest(asked, entries) {
  return entries.reduce((top, entry) => {
    const points = score(asked, entry.keywords) * (entry.weight ?? 1);
    return points > top.points ? { entry, points } : top;
  }, { entry: null, points: 0 });
}
