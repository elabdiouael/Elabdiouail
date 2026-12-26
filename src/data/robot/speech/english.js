const V = '[aeiouy]';
const C = '[bcdfghjklmnpqrstvwxz]';

/** English spelling hides its sounds: the commonest words are simply learnt, the rest is guessed. */
export const ENGLISH = {
  words: {
    a: '@', i: 'Aj', the: 'D@', to: 'tu', of: 'Vv', and: '&nd', is: 'Iz', his: 'hIz', was: 'wVz', are: 'A%', you: 'ju', your: 'jO%', he: 'hi', she: 'Si', we: 'wi', me: 'mi', be: 'bi', do: 'du', does: 'dVz', have: 'h&v', has: 'h&z', with: 'wID', this: 'DIs', that: 'D&t', these: 'Diz', they: 'DEj', their: 'DE%', there: 'DE%', them: 'DEm', then: 'DEn', what: 'wVt', who: 'hu', where: 'wE%', from: 'f%Vm', for: 'fO%', or: 'O%', one: 'wVn', two: 'tu', some: 'sVm', come: 'kVm', go: 'gow', so: 'sow', no: 'now', my: 'mAj', by: 'bAj', any: 'Eni', many: 'mEni', every: 'Ev%i', here: 'hi%', were: 'w@%', very: 'vE%i',
    want: 'wAnt', know: 'now', show: 'Sow', follow: 'fAlow', work: 'w@%k', world: 'w@%ld', works: 'w@%ks', people: 'pip@l', idea: 'AjdI@', please: 'pliz', says: 'sEz', said: 'sEd', can: 'k&n', could: 'kUd', would: 'wUd', should: 'SUd', look: 'lUk', good: 'gUd', great: 'g%Ejt', walk: 'wOk', talk: 'tOk', wall: 'wOl', all: 'Ol', hall: 'hOl', call: 'kOl', small: 'smOl', door: 'dO%', room: '%um', museum: 'mjuzi@m', career: 'k@%i%', cinema: 'sIn@m@', project: 'p%AdZEkt', projects: 'p%AdZEkts', engineer: 'EndZIni%', software: 'sOftwE%', website: 'wEbsAjt', web: 'wEb', site: 'sAjt', email: 'imEjl', build: 'bIld', built: 'bIlt', buildings: 'bIldINz', live: 'lIv', give: 'gIv', love: 'lVv', move: 'muv', computer: 'k@mpjut@%', data: 'dEjt@', system: 'sIst@m', systems: 'sIst@mz', letter: 'lEt@%', robot: '%owbAt', ask: '&sk', answer: '&ns@%', only: 'ownli', once: 'wVns', other: 'VD@%', another: '@nVD@%', about: '@bAwt', again: '@gEn', away: '@wEj', hello: 'hElow', welcome: 'wElk@m', ouael: 'waEl', zelli: 'zEli', cv: 'sivi', '3d': 'T%idi', '2d': 'tudi', ai: 'EjAj', own: 'own', year: 'ji%', years: 'ji%z', video: 'vIdiow', screen: 'sk%in', next: 'nEkst', whole: 'howl', side: 'sAjd', behind: 'bIhAjnd', find: 'fAjnd', guide: 'gAjd', wait: 'wEjt', ready: '%Edi', thing: 'TIN', things: 'TINz', seven: 'sEv@n', order: 'O%d@%', visit: 'vIzIt', visitor: 'vIzIt@%', four: 'fO%', eight: 'Ejt',
  },
  numbers: ['zi%ow', 'wVn', 'tu', 'T%i', 'fO%', 'fAjv', 'sIks', 'sEv@n', 'Ejt', 'nAjn', 'tEn'],
  rules: [
    ['tion', 'S@n'], ['sion', 'Z@n'], ['ture', 'tS@%'], ['ight', 'Ajt'], ['ough', 'O'], ['augh', 'O'], ['eigh', 'Ej'], ['igh', 'Aj'], ['tch', 'tS'], ['dge', 'dZ'], ['ing$', 'IN'], ['ck', 'k'], ['ch', 'tS'], ['sh', 'S'], ['ph', 'f'], ['th(?=e$|ese|os|is|at|an|er)', 'D'], ['th', 'T'], ['wh', 'w'], ['^wr', '%'], ['kn', 'n', '^'], ['qu', 'kw'], ['gh', ''], ['ng', 'N'],
    ['ed$', 'Id', '[td]'], ['ed$', 't', '[pkfsx]|ch|sh'], ['ed$', 'd', C], ['es$', 'Iz', '[szx]|ch|sh'], ['es$', 'z', C], ['le$', '@l', C], ['ly$', 'li'], ['ous$', '@s'], ['e$', '', `${V}.*${C}+|${C}u`],
    ['ee|ea', 'i'], ['oo', 'u'], ['ai|ay', 'Ej'], ['oy|oi', 'Oj'], ['ou|ow(?=[nd])', 'Aw'], ['ow', 'ow'], ['oa', 'ow'], ['au|aw', 'O'], ['ew|ue', 'ju'], ['ei|ey', 'Ej'], ['ie', 'i'],
    ['ar', 'A%'], ['or', 'O%'], ['(er|ir|ur)', '@%'],
    [`a(?=${C}(e|ing|ion|ed|es|y)$)`, 'Ej'], [`e(?=${C}e$)`, 'i'], [`i(?=${C}(e|ed|es|ing)$)`, 'Aj'], [`o(?=${C}(e|ed|es|ing)$)`, 'ow'], [`u(?=${C}(e|ed|es|ing)$)`, 'ju'],
    ['a$', '@'], ['a', '&'], ['e', 'E'], ['i$', 'i'], ['i', 'I'], ['o$', 'ow'], ['o', 'A'], ['u', 'V'], [`y(?=${V})`, 'j'], ['y$', 'Aj', `^${C}+`], ['y$', 'i'], ['y', 'I'],
    ['c(?=[eiy])', 's'], ['c', 'k'], ['g(?=[ei])', 'dZ'], ['j', 'dZ'], ['x', 'ks'], ['q', 'k'], ['s$', 'z', `${V}|[bdglmnrvw]`], ['r', '%'],
    ['bb', 'b'], ['dd', 'd'], ['ff', 'f'], ['gg', 'g'], ['ll', 'l'], ['mm', 'm'], ['nn', 'n'], ['pp', 'p'], ['ss', 's'], ['tt', 't'], ['zz', 'z'], ['([bdfghklmnpstvwz])', '='],
  ],
};
