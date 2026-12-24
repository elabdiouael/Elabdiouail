import { normalize } from './language';

/** "Take me to...": how a visitor asks to be walked somewhere, in the four languages. */
const WISHES = [
  'take me', 'bring me', 'lead me', 'lead the way', 'guide me', 'walk me', 'show me', 'let s go', 'go to', 'i want to see', 'i want to go',
  'emmene moi', 'emmenez moi', 'amene moi', 'amenez moi', 'conduis moi', 'conduisez moi', 'guide moi', 'guidez moi', 'montre moi', 'montrez moi', 'on va', 'allons', 'je veux voir', 'je veux aller', 'je voudrais voir',
  'ddini', 'dini', 'dinni', 'eddini', 'deni', 'ddina', 'dina', 'wesselni', 'wsselni', 'wselni', 'weslni', 'wasselni', 'werrini', 'werini', 'warini', 'wrini', 'yallah l', 'yalah l', 'yallah nmchiw', 'nemchiw', 'nmchiw', 'nemchi', 'nmchi', 'nchouf', 'nchuf', 'nmshi', 'jini', 'sbe9ni', 'sir biya', 'sir bia',
  'خذني', 'خدني', 'وصلني', 'ديني', 'اديني', 'وريني', 'ارني', 'دلني', 'نمشيو', 'نشوف',
];

/** Does the visitor ask to be taken somewhere, rather than told about it? */
export function isLeadWish(text) {
  const asked = normalize(text);
  return WISHES.some((wish) => asked.includes(` ${normalize(wish).trim()} `));
}
