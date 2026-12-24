/** Words and letters of a headline, each letter with its place in the whole: [[{ letter, at }]]. */
export function spell(text) {
  const words = text.split(' ');
  return words.map((word, w) => {
    const before = words.slice(0, w).join('').length;
    return [...word].map((letter, i) => ({ letter, at: before + i }));
  });
}
