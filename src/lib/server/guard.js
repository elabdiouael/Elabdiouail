import { SERVER } from '@/config/server.config';

/** bucket → visitor → timestamps of recent requests; and bucket → { day, count }. */
const recent = new Map();
const daily = new Map();

const visitorOf = (request) => (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();

/** Counts this request; true when the visitor or the day is over its limit. */
export function overLimit(request, bucket) {
  const { perVisitor, windowMs, perDay } = SERVER.limits[bucket];
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  const day = daily.get(bucket)?.day === today ? daily.get(bucket) : { day: today, count: 0 };
  daily.set(bucket, day);

  if (!recent.has(bucket)) recent.set(bucket, new Map());
  const visitors = recent.get(bucket);
  visitors.forEach((times, key) => times[times.length - 1] < now - windowMs && visitors.delete(key));
  const key = visitorOf(request);
  const times = (visitors.get(key) || []).filter((t) => t > now - windowMs);
  if (times.length >= perVisitor || day.count >= perDay) return true;
  visitors.set(key, [...times, now]);
  day.count += 1;
  return false;
}

/** Browsers send Origin on every POST: refuse other sites calling these routes. */
export function sameOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try {
    return Boolean(origin) && new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Parsed JSON object, or null when it is missing, too large or malformed. */
export async function readJson(request) {
  const text = await request.text().catch(() => '');
  if (!text || text.length > SERVER.maxBodyBytes) return null;
  try {
    const data = JSON.parse(text);
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  }
}

export const refuse = (status, error) => Response.json({ error }, { status });
