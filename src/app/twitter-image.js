import { renderShareCard, shareCardAlt, shareCardSize } from '@/lib/shareCard';

export const alt = shareCardAlt;
export const size = shareCardSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareCard();
}
