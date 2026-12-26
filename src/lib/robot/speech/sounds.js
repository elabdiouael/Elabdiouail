/**
 * The sounds Zelli's voice box can make. Codes are one character, so a word is a plain string.
 *   f     = resonances of the mouth, in Hz (the first three tell one vowel from another)
 *   ms    = how long it lasts; `voice` / `breath` / `hiss` = level of the buzz, of air through the
 *           mouth and of air at the teeth; `at` = pitch of the hiss, `wide` = how blurred it is
 *   stop  = the mouth closes first, then lets go with a hiss; `trill` = the tongue taps
 */
const vowel = (f, ms = 105) => ({ f, ms, voice: 1, vowel: true });
const nasal = (f, ms = 125) => ({ f, ms, voice: 0.85, vowel: true, nose: true });
const hum = (f, ms = 62, more = {}) => ({ f, ms, voice: 0.5, ...more });
const hiss = (at, wide, level, ms = 92, more = {}) => ({ ms, voice: 0, hiss: level, at, wide, ...more });
const stop = (at, wide, level, voice = 0, more = {}) => ({ ms: 78, stop: true, voice, hiss: level, at, wide, ...more });

export const SOUNDS = {
  // Vowels
  a: vowel([740, 1420, 2550]), A: vowel([720, 1120, 2500], 120), E: vowel([560, 1830, 2580]), e: vowel([400, 2120, 2700]),
  i: vowel([290, 2280, 3000]), I: vowel([410, 1960, 2600], 78), o: vowel([420, 820, 2500], 115), O: vowel([580, 960, 2500]),
  u: vowel([320, 800, 2350]), U: vowel([450, 1050, 2280], 80), y: vowel([280, 1820, 2200]), x: vowel([400, 1480, 2300]),
  '@': vowel([500, 1450, 2480], 58), V: vowel([650, 1220, 2450], 88), '&': vowel([700, 1720, 2480], 115),
  // Through the nose: an, on, in
  1: nasal([660, 1060, 2500]), 2: nasal([440, 820, 2450]), 4: nasal([620, 1620, 2550]),
  // Hummed consonants
  m: hum([260, 1050, 2200], 72, { nose: true }), n: hum([270, 1650, 2650], 66, { nose: true }), N: hum([280, 2150, 2900], 78, { nose: true }),
  l: hum([370, 1250, 2700]), r: hum([440, 1380, 2450], 74, { voice: 0.75, trill: true }), '%': hum([350, 1180, 1680], 70, { voice: 0.7 }),
  R: hum([520, 1150, 2350], 74, { voice: 0.45, breath: 0.35 }), w: hum([310, 720, 2250], 64, { voice: 0.7 }), j: hum([290, 2250, 3000], 60, { voice: 0.7 }),
  3: hum([780, 1280, 2500], 88, { voice: 0.62, creak: true }), G: hum([420, 1180, 2350], 84, { voice: 0.42, breath: 0.5 }),
  // Hissed consonants
  s: hiss(6300, 1900, 0.5), S: hiss(2900, 1200, 0.62, 100), f: hiss(4600, 5200, 0.2), T: hiss(5400, 5200, 0.17),
  H: hiss(1650, 900, 0.5, 96), X: hiss(1500, 620, 0.62, 98), h: { f: null, ms: 58, voice: 0, breath: 0.6 },
  z: hiss(6100, 1900, 0.3, 82, { voice: 0.32 }), Z: hiss(2700, 1100, 0.36, 88, { voice: 0.36 }), v: hiss(4300, 5000, 0.1, 66, { voice: 0.42 }), D: hiss(5000, 5000, 0.08, 58, { voice: 0.45 }),
  // Stops
  p: stop(900, 1500, 0.4), t: stop(4600, 2600, 0.55), k: stop(2000, 1100, 0.6), q: stop(1100, 700, 0.62),
  b: stop(700, 1200, 0.24, 0.22), d: stop(4000, 2600, 0.34, 0.22), g: stop(1800, 1000, 0.36, 0.22), '?': { ms: 46, stop: true, voice: 0, hiss: 0 },
  // Silences
  ' ': { ms: 26, voice: 0, rest: true }, ',': { ms: 190, voice: 0, rest: true }, '.': { ms: 290, voice: 0, rest: true },
};
