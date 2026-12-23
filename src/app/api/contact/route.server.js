import { ROBOT } from '@/config/robot.config';
import { DEADLINES, getService } from '@/data/robot/services';
import { composeLetter, letterErrors } from '@/lib/robot/letter';
import { overLimit, readJson, refuse, sameOrigin } from '@/lib/server/guard';
import { mailToOwner } from '@/lib/server/mailer';

export const maxDuration = 20;

const text = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');

/** Keeps known fields and known options only. */
function clean(data) {
  const { nameMax, emailMax, messageMax } = ROBOT.letter;
  const service = getService(data.service);
  return {
    name: text(data.name, nameMax),
    email: text(data.email, emailMax),
    message: text(data.message, messageMax),
    service: service?.id ?? null,
    features: service && Array.isArray(data.features) ? service.features.filter((f) => data.features.includes(f)) : [],
    deadline: DEADLINES.includes(data.deadline) ? data.deadline : '',
  };
}

/** POST a letter → { delivered: true } once the email provider has accepted it. */
export async function POST(request) {
  if (!process.env.RESEND_API_KEY) return refuse(501, 'not configured');
  if (!sameOrigin(request)) return refuse(403, 'forbidden');
  const data = await readJson(request);
  if (!data) return refuse(400, 'bad request');
  // Honeypot: a field no person sees. Bots that fill it get a refusal, not an email.
  if (data.website) return refuse(400, 'bad request');
  const letter = clean(data);
  if (Object.keys(letterErrors(letter)).length) return refuse(400, 'incomplete letter');
  if (overLimit(request, 'contact')) return refuse(429, 'too many letters');
  const { subject, body } = composeLetter(letter);
  const delivered = await mailToOwner({ subject, body, replyTo: letter.email.trim() }).catch((e) => {
    console.error('[contact]', e.message);
    return false;
  });
  return delivered ? Response.json({ delivered: true }) : refuse(502, 'not delivered');
}
