import { ImageResponse } from 'next/og';
import { OG_CONFIG as OG } from '@/config/og.config';
import { STRATA } from '@/config/strata.config';
import { PROFILE } from '@/data/cv';
import { strataPaths } from '@/lib/strata';

export const shareCardSize = OG.size;
export const shareCardAlt = `${PROFILE.name} — ${PROFILE.title}`;

const LAYERS = strataPaths(STRATA.museum.layers).reverse();

/** The build-time share card: name, role, location and a wall of layered earth. */
export function renderShareCard() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: OG.colors.plaster }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: OG.padding }}>
          <div style={{ display: 'flex', fontSize: OG.font.eyebrow, letterSpacing: 4, color: OG.colors.brass }}>{OG.eyebrow}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: OG.font.name, fontWeight: 700, color: OG.colors.ink, letterSpacing: -2, lineHeight: 1.05 }}>{PROFILE.name}</div>
            <div style={{ display: 'flex', marginTop: 18, fontSize: OG.font.title, color: OG.colors.muted }}>{PROFILE.title}</div>
            <div style={{ display: 'flex', marginTop: 10, fontSize: OG.font.title, color: OG.colors.muted }}>{PROFILE.location}</div>
          </div>
          <div style={{ display: 'flex', fontSize: OG.font.footer, color: OG.colors.ink }}>{OG.footer}</div>
        </div>
        <svg width={OG.wall} height={OG.size.height} viewBox="0 0 1000 1000" preserveAspectRatio="none">
          {LAYERS.map(({ body, color, top }) => <path key={top} d={body} fill={color} />)}
        </svg>
      </div>
    ),
    OG.size,
  );
}
