import { SERVER } from '@/config/server.config';
import { REPLY_SCHEMA, SYSTEM_PROMPT, toAction } from './robotPrompt';

/**
 * One answer from Claude as { reply, action, questions }, or null when it declined, was cut
 * short or failed (the client then answers from its own notes).
 * `messages` = Messages API turns, starting and ending with the visitor.
 */
export async function askClaude(messages) {
  const { url, version, model: defaultModel, effort, maxTokens, timeoutMs, fallbackBeta } = SERVER.claude;
  const model = process.env.ROBOT_MODEL || defaultModel;
  // Haiku has no server-side fallback for declined requests.
  const canFallBack = !model.includes('haiku');
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': version,
      ...(canFallBack && { 'anthropic-beta': fallbackBeta }),
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages,
      output_config: { effort, format: { type: 'json_schema', schema: REPLY_SCHEMA } },
      ...(canFallBack && { fallbacks: 'default' }),
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    console.error('[robot] Claude API', res.status, (await res.text()).slice(0, 300));
    return null;
  }
  const { stop_reason: stop, content } = await res.json();
  if (stop !== 'end_turn') return null;
  const text = content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  const { reply, action, target, questions } = JSON.parse(text);
  return { reply, action: toAction({ action, target }), questions: questions.slice(0, 3) };
}
