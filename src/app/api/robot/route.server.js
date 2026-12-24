import { ROBOT } from '@/config/robot.config';
import { askClaude } from '@/lib/server/claude';
import { overLimit, readJson, refuse, sameOrigin } from '@/lib/server/guard';

export const maxDuration = 30;

/** Visitor / robot lines → Messages API turns that start and end with the visitor. */
function toTurns(messages, place) {
  const { maxTurns, maxQuestion } = ROBOT.api;
  if (!Array.isArray(messages)) return null;
  const turns = messages.slice(-maxTurns)
    .filter((m) => typeof m?.text === 'string' && m.text.trim())
    .map((m) => ({ role: m.from === 'robot' ? 'assistant' : 'user', content: m.text.slice(0, m.from === 'robot' ? 2 * maxQuestion : maxQuestion) }));
  while (turns.length && turns[0].role !== 'user') turns.shift();
  const last = turns[turns.length - 1];
  if (last?.role !== 'user') return null;
  if (typeof place === 'string' && place) last.content = `[The visitor is in: ${place.slice(0, 60)}]\n${last.content}`;
  return turns;
}

/** POST { messages, place } → { reply, action, questions }. 501 when no AI key is configured. */
export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) return refuse(501, 'not configured');
  if (!sameOrigin(request)) return refuse(403, 'forbidden');
  const data = await readJson(request);
  const turns = toTurns(data?.messages, data?.place);
  if (!turns) return refuse(400, 'bad request');
  if (overLimit(request, 'ask')) return refuse(429, 'too many questions');
  const answer = await askClaude(turns).catch((e) => {
    console.error('[robot]', e.message);
    return null;
  });
  return answer ? Response.json(answer) : refuse(502, 'no answer');
}
