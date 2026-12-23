import { ROBOT } from '@/config/robot.config';
import { publicUrl } from '@/config/site.config';
import { PROFILE } from '@/data/cv';
import { getService } from '@/data/robot/services';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EMPTY_LETTER = { name: '', email: '', message: '', deadline: '', features: [], website: '' };

/** Field → what to fix, in the order of the sheet. Used by the sheet and by the server route. */
export function letterErrors({ name, email, message }) {
  const errors = {};
  if (!message?.trim()) errors.message = 'Write at least a few words.';
  if (!name?.trim()) errors.name = 'Add your name so Ouael knows who is writing.';
  if (!EMAIL.test(email?.trim() || '')) errors.email = 'Add an email like name@company.com so he can answer.';
  return errors;
}

/** The letter as plain text: { subject, body }. */
export function composeLetter({ service: serviceId, name, email, message, deadline, features = [] }) {
  const service = getService(serviceId);
  const from = name.trim().replace(/\s+/g, ' ');
  const lines = [message.trim(), ''];
  if (service) {
    lines.push(`Website: ${service.title}`);
    if (features.length) lines.push(`Needs: ${features.join(', ')}`);
    if (deadline) lines.push(`When: ${deadline}`);
    lines.push('');
  }
  lines.push(`${from} (${email.trim()})`, 'Written in the 3D museum');
  return { subject: service ? `Website order: ${service.title}, from ${from}` : `Letter from ${from}`, body: lines.join('\n') };
}

/** A prefilled email in the visitor's own mail app. */
export function letterMailto(letter) {
  const { subject, body } = composeLetter(letter);
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Resolves to 'delivered' only when the server confirms it, otherwise 'undelivered'. */
export async function sendLetter(letter) {
  try {
    const res = await fetch(publicUrl(ROBOT.api.send), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(letter),
      signal: AbortSignal.timeout(ROBOT.api.timeoutMs),
    });
    const data = await res.json().catch(() => null);
    return res.ok && data?.delivered === true ? 'delivered' : 'undelivered';
  } catch {
    return 'undelivered';
  }
}
