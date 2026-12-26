/** Arabic is written without its short vowels: a neutral one is slipped between two consonants. */
export const ARABIC = {
  words: { في: 'fi', من: 'min', على: '3ala', إلى: 'ila', هو: 'huwa', هي: 'hija', أنا: 'ana', الله: 'allah' },
  numbers: ['sifr', 'waHid', 'iTnan', 'Talata', 'arba3a', 'Xamsa', 'sitta', 'sab3a', 'Tamanja', 'tis3a', '3aSara'],
  rules: [
    ['ال', 'al', '^'], ['[اآى]', 'a'], ['[أء]', '?a'], ['إ', '?i'], ['ؤ', '?u'], ['ئ', '?i'], ['ة', 'a'], ['و(?=[اي])', 'w'], ['و', 'u'], ['ي(?=[او])', 'j'], ['ي', 'i'],
    ['َ', 'a'], ['ِ', 'i'], ['ُ', 'u'],
    ...Object.entries({ ب: 'b', ت: 't', ث: 'T', ج: 'Z', ح: 'H', خ: 'X', د: 'd', ذ: 'D', ر: 'r', ز: 'z', س: 's', ش: 'S', ص: 's', ض: 'd', ط: 't', ظ: 'D', ع: '3', غ: 'G', ف: 'f', ق: 'q', ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h' })
      .flatMap(([letter, sound]) => [[`${letter}(?=[بتثجحخدذرزسشصضطظعغفقكلمنه])`, `${sound}a`], [letter, sound]]),
  ],
};
