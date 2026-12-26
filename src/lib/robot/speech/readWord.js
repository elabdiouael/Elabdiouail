/**
 * Reads one written word aloud, letter group by letter group: the first rule that fits at a place
 * wins. A rule is [letters, sounds, before?]: `letters` is a pattern (it may look ahead), `before` one
 * the start of the word up to there must match; the sounds '=' mean "the letters themselves". (No lookbehind: Safari 15 cannot read it.)
 */
export function compileRules(rules) {
  return rules.map(([letters, sounds, before]) => ({ letters: new RegExp(letters, 'y'), sounds, before: before && new RegExp(`(?:${before})$`) }));
}

export function readWord(word, rules) {
  let sounds = '';
  let i = 0;
  while (i < word.length) {
    const rule = rules.find(({ letters, before }) => {
      letters.lastIndex = i;
      return letters.test(word) && (!before || before.test(word.slice(0, i)));
    });
    if (!rule) i += 1; // a sign without a sound
    else {
      rule.letters.lastIndex = i;
      const [taken] = rule.letters.exec(word);
      sounds += rule.sounds === '=' ? taken : rule.sounds;
      i += Math.max(1, taken.length);
    }
  }
  return sounds;
}
