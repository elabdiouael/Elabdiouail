/**
 * Darija typed with Latin letters → a spelling a French voice reads almost right
 * (devices have no darija voice): 3 → a, 7 → h, 9 → k, w → ou, kh / gh → r.
 */
const RULES = [
  [/hhh+/g, ''],
  [/kh/g, 'kr'], [/gh/g, 'r'], [/sh/g, 'ch'],
  [/3a|a3/g, 'aa'], [/3/g, 'a'], [/7/g, 'h'], [/9/g, 'k'],
  [/\bw\b/g, 'ou'], [/ouw|ou(?=[aeiou])/g, 'ou-'], [/w/g, 'ou'], [/ouou/g, 'ou'], [/(^|[^oaeq])u/g, '$1ou'],
  [/g(?=[ei])/g, 'gu'],
  // French would turn these into z, a nasal vowel or silence.
  [/([aeiou])s(?=[aeiou])/g, '$1ss'], [/([aeiou])n\b/g, '$1nne'], [/([^\s])e\b/g, '$1eu'], [/nneu\b/g, 'nne'], [/([bdt])\b/g, '$1e'],
];

export const darijaForFrenchVoice = (text) => RULES.reduce((words, [sound, letters]) => words.replace(sound, letters), text.toLowerCase());
