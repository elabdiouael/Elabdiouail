import { SERVER } from '@/config/server.config';
import { PROFILE } from '@/data/cv';

/** Emails the letter to the owner through Resend. Returns true only once Resend has accepted it. */
export async function mailToOwner({ subject, body, replyTo }) {
  const { url, from, timeoutMs } = SERVER.mail;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    body: JSON.stringify({ from: process.env.CONTACT_FROM || from, to: [process.env.CONTACT_TO || PROFILE.email], reply_to: replyTo, subject, text: body }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) console.error('[contact] Resend', res.status, (await res.text()).slice(0, 300));
  return res.ok;
}
