import { PHRASES, ROOM_SUBJECTS, TURNS } from '@/data/robot/phrases';
import { nextQuestions } from './chips';
import { answerInstant } from './instant';
import { compile, strongest } from './match';
import { answerService, findNote, noteById, tellNote } from './notes';
import { answerAspect, answerProject, moreProject, tellProject } from './projects';
import { asksUnlisted, findTech, techNamed, tellTech } from './technologies';
import { toWords } from './text';

const TURN_WORDS = Object.entries(TURNS).map(([turn, words]) => ({ turn, keywords: compile(words) }));
/** Pleasantries that give way when the same message also asks something. */
const POLITE = new Set(['hello', 'thanks', 'howAreYou', 'praise', 'bye']);
/** Below this a match is a coincidence. */
const CERTAIN = 0.5;
const SHORT = 4;

/** Opens a subject by its code: 'price', 'project:diagblood', 'tech:Docker'. */
function open(code, context) {
  const [kind, id] = code.split(':');
  if (kind === 'project') return tellProject(id, 'story', context);
  if (kind === 'tech') return tellTech(techNamed(id), [], context);
  const note = noteById(kind);
  return note ? tellNote(note, context) : null;
}

/** "More", "yes", "no", "what is this?": understood from what was said last and from the room. */
function answerTurn(asked, context) {
  const { entry, points } = strongest(asked, TURN_WORDS);
  if (!entry || points < CERTAIN || (entry.turn !== 'here' && asked.length > SHORT)) return null;
  const { topic, told, place, phrases } = context;
  if (entry.turn === 'no') return { text: phrases.okay, topic: 'okay', action: null };
  if (entry.turn === 'here') return open(ROOM_SUBJECTS[place] ?? 'rooms', context);
  if (topic?.startsWith('project:')) return moreProject(topic, told, context) ?? open('projects', context);
  const following = (noteById(topic)?.next ?? []).find((code) => !told.includes(code) && !code.startsWith('tech:'));
  return open(following ?? 'tour', context);
}

function answerSentence(sentence, context) {
  const asked = toWords(sentence);
  if (!asked.length) return null;
  const instant = answerInstant(sentence, asked, context) ?? answerProject(asked, context);
  if (instant) return instant;
  const { entry, points } = findNote(asked);
  const aspect = answerAspect(asked, context.topic, context);
  if (aspect && aspect.points >= points) return aspect;
  const tech = findTech(asked);
  if (tech.points > points) return tellTech(tech.entry, asked, context);
  if (points < 2 && asksUnlisted(asked)) return { text: context.phrases.techElse, topic: 'unlisted', action: { type: 'letter', target: '' }, next: ['skills', 'best'] };
  const turn = points < 2 && answerTurn(asked, context);
  if (turn) return turn;
  const service = answerService(asked, entry?.note, points, context);
  if (service) return service;
  return points > CERTAIN ? tellNote(entry.note, context) : null;
}

/**
 * Answers from the museum's own notes, without a server.
 * `topic` = subject of the previous answer, `told` = subjects told so far,
 * `place` = room name, `touch` = no keyboard.
 * Returns { text, action, topic, questions }.
 */
export function think(question, { language = 'en', topic = null, told = [], place = null, touch = false } = {}) {
  const phrases = PHRASES[language] ?? PHRASES.en;
  const context = { language: PHRASES[language] ? language : 'en', phrases, topic, told, place, touch };
  const parts = question.split(/[?!;\n؟]+|\.\s/).map((part) => answerSentence(part, context)).filter(Boolean);
  const answers = parts.filter((a, i) => parts.findIndex((b) => b.topic === a.topic) === i);
  const asked = answers.filter((a) => !POLITE.has(a.topic));
  const kept = (asked.length ? asked : answers.slice(0, 1)).slice(0, 2);
  if (!kept.length) {
    const misses = told.filter((t) => t === 'unknown').length;
    kept.push({ text: phrases.unknown[misses % phrases.unknown.length], topic: 'unknown', action: { type: 'letter', target: '' } });
  }
  const last = kept[kept.length - 1];
  return {
    text: kept.map((a) => a.text).join('\n\n'),
    action: kept.find((a) => a.action)?.action ?? null,
    topic: last.topic,
    questions: nextQuestions(last, context),
  };
}
