import { PROFILE } from '@/data/cv';
import { publicUrl } from '@/config/site.config';

export const dynamic = 'force-static';

/** Added to a phone's Home Screen, the museum opens as an app: no browser bars. */
export default function manifest() {
  return {
    id: publicUrl('/'),
    name: `${PROFILE.name} — 3D Museum`,
    short_name: 'Museum',
    description: 'A walkable 3D museum of software projects.',
    start_url: publicUrl('/?mode=3d'),
    scope: publicUrl('/'),
    display: 'standalone',
    display_override: ['fullscreen', 'standalone'],
    background_color: '#f4f1ea',
    theme_color: '#f4f1ea',
    icons: [192, 512].map((size) => ({ src: publicUrl(`/icons/icon-${size}.png`), sizes: `${size}x${size}`, type: 'image/png' })),
  };
}
