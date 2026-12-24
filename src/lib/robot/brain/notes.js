import { NOTES } from '@/data/robot/knowledge';
import { SERVICES, serviceText } from '@/data/robot/services';
import { FACTS, toAction } from './facts';
import { compile, strongest } from './match';
import { fill } from './text';

/** The question printed on a chip always opens its own subject. */
const ENTRIES = NOTES.map((note) => ({ note, weight: note.weight, keywords: compile([...note.words, ...Object.values(note.ask ?? {})]) }));
const KINDS = SERVICES.map((service) => ({ service, keywords: compile(service.keywords) }));
/** Subjects where naming a kind of website goes straight to its order sheet. */
const ORDERING = new Set(['order', 'careerRoom']);

export const findNote = (asked) => strongest(asked, ENTRIES);
export const noteById = (id) => NOTES.find((n) => n.id === id);

/** Lines of a subject are said in turn: jokes do not repeat. */
const line = (say, turn) => (Array.isArray(say) ? say[turn % say.length] : say);

export function tellNote(note, { language, phrases: _phrases, touch, told }) {
  const say = touch && note.touch ? note.touch : note.say;
  const turn = told.filter((topic) => topic === note.id).length;
  return { text: fill(line(say[language], turn), FACTS), topic: note.id, action: toAction(note.action), next: note.next };
}

/** "Une boutique en ligne": the matching order sheet, unless the question is about something else. */
export function answerService(asked, note, points, context) {
  const { entry } = strongest(asked, KINDS);
  if (!entry) return null;
  const { service } = entry;
  const action = { type: 'services', target: service.id };
  if (note && points > 1 && !ORDERING.has(note.id)) return note.action === 'services' ? { ...tellNote(note, context), action } : null;
  const { title, line: about } = serviceText(service, context.language);
  return { text: fill(context.phrases.orderOne, { service: title, serviceLine: about }), topic: 'order', action, next: ['price', 'duration', 'prepare'] };
}
