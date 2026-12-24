import { compile, strongest } from './match';
import { fill } from './text';

const LOCALES = { en: 'en-GB', fr: 'fr-FR', ary: 'fr-MA', ar: 'ar-MA' };
const TIME = compile(['what time', 'the time', 'quelle heure', 'ch7al f sa3a', 'ch7al sa3a', 'ch7al hadi f sa3a', 'كم الساعه', 'الساعه الان']);
const DATE = compile(['what day', 'the date', 'today s date', 'quel jour', 'quelle date', 'chmen nhar', 'ina nhar', 'chno nhar', 'اي يوم', 'التاريخ', 'تاريخ اليوم']);
const OPERATORS = { '+': [1, (a, b) => a + b], '-': [1, (a, b) => a - b], '*': [2, (a, b) => a * b], '/': [2, (a, b) => a / b] };

/** Plain arithmetic with + - * / and parentheses, or null when it is anything else. */
export function calculate(expression) {
  const tokens = expression.match(/\d+(?:\.\d+)?|[-+*/()]/g) ?? [];
  let at = 0;
  const primary = () => {
    const token = tokens[at];
    at += 1;
    if (token === '-') return -primary();
    if (token !== '(') return Number(token ?? NaN);
    const inside = climb(1);
    if (tokens[at] !== ')') return NaN;
    at += 1;
    return inside;
  };
  function climb(level) {
    let left = primary();
    while (OPERATORS[tokens[at]]?.[0] >= level) {
      const [rank, apply] = OPERATORS[tokens[at]];
      at += 1;
      left = apply(left, climb(rank + 1));
    }
    return left;
  }
  const result = climb(1);
  return at === tokens.length && Number.isFinite(result) ? result : null;
}

/** "12 x 8", "(3+4)*2", "15% of 300"; never a date, a phone number or 24/7. */
function sumIn(question) {
  const text = question.toLowerCase().replace(/(\d)\s*%\s*(?:of|de|mn|men|من)\s*(?=\d)/g, '$1/100*').replace(/(\d)\s*[x×]\s*(?=[\d(])/g, '$1*').replace(/÷/g, '/').replace(/(\d),(?=\d)/g, '$1.');
  const [sum] = text.match(/[(\d-][\d\s.+\-*/()]*[\d)]/g)?.filter((s) => /[\d)]\s*[-+*/]\s*[(\d]/.test(s)) ?? [];
  if (!sum || /\d+\s*[/-]\s*\d+\s*[/-]\s*\d+/.test(sum) || /^24\s*\/\s*7$/.test(sum.trim())) return null;
  return sum.trim();
}

/** Clock, calendar and arithmetic: the answers no note can hold. */
export function answerInstant(question, asked, { language, phrases }) {
  const now = new Date();
  const locale = LOCALES[language];
  const next = ['tour', 'joke'];
  if (strongest(asked, [{ keywords: TIME }]).points > 2) return { text: fill(phrases.time, { time: now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }) }), topic: 'time', action: null, next };
  if (strongest(asked, [{ keywords: DATE }]).points > 2) return { text: fill(phrases.date, { date: now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) }), topic: 'date', action: null, next };
  const sum = sumIn(question);
  const result = sum && calculate(sum);
  if (typeof result !== 'number') return null;
  return { text: fill(phrases.sum, { sum: sum.replace(/\s*\*\s*/g, ' × '), result: result.toLocaleString(locale, { maximumFractionDigits: 4 }) }), topic: 'sum', action: null, next };
}
