import { ImageResponse } from 'next/og';
import { OG_CONFIG as OG } from '@/config/og.config';
import { PROFILE } from '@/data/cv';

export const shareCardSize = OG.size;
export const shareCardAlt = `${PROFILE.name} — ${PROFILE.title}`;

const { cols, rows, tile, gap } = OG.mosaic;

/** One diamond zellige tile, colors cycling deterministically through the palette. */
function Tile({ i }) {
  const color = OG.colors.tiles[(i * 7 + Math.floor(i / cols)) % OG.colors.tiles.length];
  return <div style={{ width: tile, height: tile, background: color, transform: 'rotate(45deg) scale(0.72)', borderRadius: 6 }} />;
}

/** The build-time share card: name, role, location and a zellige mosaic band. */
export function renderShareCard() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: OG.colors.plaster, padding: OG.padding }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, paddingRight: OG.padding / 2 }}>
          <div style={{ display: 'flex', fontSize: OG.font.eyebrow, letterSpacing: 4, color: OG.colors.brass }}>{OG.eyebrow}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: OG.font.name, fontWeight: 700, color: OG.colors.ink, letterSpacing: -2, lineHeight: 1.05 }}>{PROFILE.name}</div>
            <div style={{ display: 'flex', marginTop: 18, fontSize: OG.font.title, color: OG.colors.muted }}>{PROFILE.title}</div>
            <div style={{ display: 'flex', marginTop: 10, fontSize: OG.font.title, color: OG.colors.muted }}>{PROFILE.location}</div>
          </div>
          <div style={{ display: 'flex', fontSize: OG.font.footer, color: OG.colors.ink }}>{OG.footer}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: cols * (tile + gap), alignContent: 'center', gap }}>
          {Array.from({ length: cols * rows }, (_, i) => <Tile key={i} i={i} />)}
        </div>
      </div>
    ),
    OG.size,
  );
}
