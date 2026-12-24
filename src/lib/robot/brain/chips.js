import { PROJECTS_CONTENT } from '@/data/museumContent';
import { DEFAULT_NEXT } from '@/data/robot/phrases';
import { noteById } from './notes';
import { fill } from './text';

const LIMIT = 3;

/** Text of the one-tap question that opens a subject, or null when it has none. */
function question(code, { language, phrases }) {
  const [kind, id] = code.split(':');
  if (kind === 'project') return fill(phrases.chipProject, { project: PROJECTS_CONTENT.find((p) => p.id === id).title.split(/ \/| \(/)[0] });
  if (kind === 'tech') return fill(phrases.chipTech, { tech: id });
  if (kind === 'aspect') return id === 'stack' ? phrases.chipStack : phrases.chipHighlights;
  return noteById(kind)?.ask?.[language] ?? null;
}

/** Up to three questions worth asking next, leaving out what was already told. */
export function nextQuestions(answer, context) {
  const seen = new Set([...context.told, answer.topic].map((t) => t?.split(':').slice(0, 2).join(':')));
  const [kind, id] = answer.topic?.split(':') ?? [];
  const open = (code) => (code.startsWith('aspect:') ? kind === 'project' && !context.told.includes(`project:${id}:${code.slice(7)}`) : code === 'joke' || !seen.has(code));
  const texts = [...(answer.next ?? []), ...DEFAULT_NEXT].filter(open).map((code) => question(code, context)).filter(Boolean);
  return [...new Set(texts)].slice(0, LIMIT);
}
