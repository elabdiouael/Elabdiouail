/** Darija typed with Latin letters and digits is written almost as it sounds. */
export const DARIJA = {
  words: { w: 'u', l: '@l', f: 'f@', b: 'b@', d: 'd@', m3a: 'm3a', hhh: 'ha ha ha', cv: 'sEvE', '3d': 'tRwAdE', '2d': 'dxdE', site: 'sit', web: 'wEb', zelli: 'zEli', ouael: 'waEl', e: 'x', la: 'la', les: 'lE', projet: 'pRoZE', projets: 'pRoZE' },
  numbers: ['sifr', 'waH@d', 'Zuj', 'tlata', 'rb3a', 'xamsa', 's@tta', 's@b3a', 'tm@nja', 't@s3ud', '3a$ra'].map((s) => s.replace('$', 'S').replace('x', 'X')),
  rules: [
    ['ch|sh', 'S'], ['kh|5', 'X'], ['gh', 'G'], ['dj', 'Z'], ['tion', 'sj2'], ['eau|au', 'o'],
    ['ouw?', 'w', '^|[aeiou]'], ['ou', 'u'], ['oo', 'u'], ['ee', 'i'], ['ai', 'Ej'], ['aa', 'aa'], ['a', 'a'], ['[éèê]', 'E'], ['à', 'a'], ['ç', 's'],
    ['e$', '@'], ['e', '@'], ['iy', 'ij'], ['i', 'i'], ['o', 'O'], ['u', 'u'],
    ['3', '3'], ['7', 'H'], ['9', 'q'], ['2', '?'],
    ['y(?=[aeiou])', 'j'], ['y', 'i'], ['w(?=[aeiou3])', 'w'], ['w', 'u'],
    ['bb', 'b'], ['dd', 'd'], ['ff', 'f'], ['ll', 'll'], ['mm', 'mm'], ['nn', 'nn'], ['rr', 'rr'], ['ss', 'ss'], ['tt', 't'], ['zz', 'zz'], ['kk', 'k'],
    ['c(?=[eiy])', 's'], ['c', 'k'], ['x', 'ks'], ['j', 'Z'], ['v', 'v'], ['([bdfghklmnpqrstz])', '='],
  ],
};
