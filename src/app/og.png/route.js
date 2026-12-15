import { renderShareCard } from '@/lib/shareCard';

/** The social share card, prerendered to /og.png at build time (works for static export too). */
export const dynamic = 'force-static';

export function GET() {
  return renderShareCard();
}
