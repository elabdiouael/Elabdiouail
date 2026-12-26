const V = '[aeiouyàâéèêëîïôùûœ]';
const C = '[bcdfghjklmnpqrstvwxz]';

/** French spelling: many silent ends, vowels through the nose, few surprises. */
export const FRENCH = {
  words: {
    est: 'E', et: 'e', les: 'lE', des: 'dE', mes: 'mE', ses: 'sE', tes: 'tE', ces: 'sE', un: '4', une: 'yn', je: 'Zx', le: 'lx', de: 'dx', ne: 'nx', me: 'mx', te: 'tx', se: 'sx', ce: 'sx', que: 'kx',
    es: 'E', plus: 'plys', tous: 'tus', avec: 'avEk', femme: 'fam', monsieur: 'mxsjx', web: 'wEb', cv: 'sEvE', site: 'sit', ouael: 'waEl', zelli: 'zEli', '3d': 'tRwAdE', '2d': 'dxdE', huit: 'yit', sept: 'sEt', dix: 'dis', six: 'sis', projet: 'pRoZE', ville: 'vil', mille: 'mil', museum: 'myzeOm', email: 'imEl',
  },
  numbers: ['zeRo', '4', 'dx', 'tRwA', 'katR', 's4k', 'sis', 'sEt', 'yit', 'nxf', 'dis'],
  rules: [
    ['tion', 'sj2'], ['eaux?|aux?', 'o'], ['ouill', 'uj'], ['euill?|ueill?', 'xj'], ['aill?', 'Aj'], ['eill?', 'Ej'], ['ill', 'ij'], ['oin', 'w4'], ['oi|oî', 'wA'], ['oux$', 'u'], ['o[uùû]', 'u'],
    ['œu|eu|œ', 'x'], ['ien(?!n)', 'j4'], ['yen(?!n)', 'j4'],
    ['ent$', '', `${C}|i|y`], ['es$', '', C], ['e$', '', `${C}|i|y|u|é`], ['er$|ez$', 'e'], ['et$', 'E'],
    [`(ain|ein|aim|in|im|yn|ym)(?!${V}|n|m)`, '4'], [`(an|am|en|em)(?!${V}|n|m)`, '1'], [`(on|om)(?!${V}|n|m)`, '2'], [`un(?!${V}|n|m)`, '4'],
    ['ai|aî|ei', 'E'], ['é', 'e'], ['[èêë]', 'E'], ['e(?=[lrstcpnmf]{2})', 'E'], ['e(?=[rlcftxz]$)', 'E'], ['e(?=[rx][bcdfghjklmnpqstvz])', 'E'], ['e', 'x'],
    ['[aàâ]', 'a'], ['[iîï]', 'i'], [`y(?=${V})`, 'j'], ['y', 'i'], [`o(?=${C}${C}|r|l|c|t|b|n)`, 'O'], ['[oô]', 'o'], ['[uùû]', 'y'],
    ['ch', 'S'], ['ph', 'f'], ['th', 't'], ['gn', 'N'], ['qu', 'k'], ['gu(?=[eiéèê])', 'g'], ['ge(?=[aou])', 'Z'], ['g(?=[eiyéèê])', 'Z'], ['c(?=[eiyéèê])', 's'], ['ç', 's'], ['ss', 's'], ['sc(?=[ei])', 's'],
    ['[sxtdpzgc]s?$', ''], [`s(?=${V})`, 'z', V], ['x', 'ks'], ['h', ''], ['j', 'Z'], ['c|k|q', 'k'], ['r+', 'R'], ['w', 'w'],
    ['ll', 'l'], ['mm', 'm'], ['nn', 'n'], ['tt', 't'], ['pp', 'p'], ['ff', 'f'], ['([abdfglmnpstvz])', '='],
  ],
};
