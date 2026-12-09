'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { DrapedPortalCurtains } from '@/scene/architecture/DrapedPortalCurtains';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { ZelligeMaterial } from '@/scene/materials/ZelligeMaterial';

/**
 * Wall span with rectangular openings: scanned tadelakt plaster segments,
 * baseboards, optional zellige wainscot + cedar cap moulding, and draped portals.
 */
export function WallWithOpenings({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  span,
  height,
  thickness,
  color,
  stuccoPBR,
  withZelligeDado = false,
  openings = [],
}) {
  const { room, colors, walls, floorLayers } = SCENE_CONFIG;
  const sorted = [...openings].sort((a, b) => a.center - b.center);
  const segments = [];
  const pierSpans = [];
  let cursor = -span / 2;

  sorted.forEach((op, idx) => {
    const leftEdge = op.center - op.width / 2;
    const rightEdge = op.center + op.width / 2;

    if (leftEdge > cursor + 0.01) {
      const w = leftEdge - cursor;
      const cx = cursor + w / 2;
      segments.push({ key: `p-${idx}`, x: cx, y: height / 2, w, h: height });
      pierSpans.push({ key: `z-${idx}`, x: cx, w });
    }
    if (op.bottom > 0.01) {
      segments.push({
        key: `s-${idx}`,
        x: op.center,
        y: op.bottom / 2,
        w: op.width,
        h: op.bottom,
      });
    }
    if (height > op.top + 0.01) {
      const lh = height - op.top;
      segments.push({
        key: `l-${idx}`,
        x: op.center,
        y: op.top + lh / 2,
        w: op.width,
        h: lh,
      });
    }
    cursor = rightEdge;
  });

  if (span / 2 > cursor + 0.01) {
    const w = span / 2 - cursor;
    const cx = cursor + w / 2;
    segments.push({ key: 'p-end', x: cx, y: height / 2, w, h: height });
    pierSpans.push({ key: 'z-end', x: cx, w });
  }

  return (
    <group position={position} rotation={rotation}>
      {/* Hand-Troweled Tadelakt Plaster Wall Segments */}
      {segments.map((seg) => (
        <WorldBox
          key={seg.key}
          args={[seg.w, seg.h, thickness]}
          position={[seg.x, seg.y, 0]}
          tile={walls.plasterTileMeters}
          uvOffset={[seg.x / walls.plasterTileMeters, seg.y / walls.plasterTileMeters]}
          castShadow
          receiveShadow
        >
          <PBRMaterial
            slot="tadelakt"
            color={color}
            normalScale={walls.plasterNormalScale}
            roughness={walls.plasterRoughness}
            aoMapIntensity={walls.plasterAoIntensity}
          />
        </WorldBox>
      ))}

      {/* Real Architectural Baseboards (Plinthes) + Optional Glazed Moroccan Zellige Dado */}
      {pierSpans.map((p) => (
        <group key={p.key}>
          {/* Molded Limestone / Cedar Plinthe Along Wall-Floor Junction */}
          <mesh position={[p.x, room.baseboardHeight / 2 + floorLayers.woodTopY, 0]} castShadow receiveShadow>
            <boxGeometry
              args={[p.w - 0.01, room.baseboardHeight, thickness + room.baseboardDepth * 2]}
            />
            <meshStandardMaterial color={colors.baseboard} roughness={0.55} />
          </mesh>

          {withZelligeDado && (
            <>
              {/* Hand-Cut Glazed Clearcoated Moroccan Zellige Dado */}
              <mesh position={[p.x, walls.dadoCenterY, 0]} receiveShadow>
                <boxGeometry args={[p.w - 0.02, walls.dadoHeight, thickness + walls.dadoProud * 2]} />
                <ZelligeMaterial repeat={[Math.max(1, p.w / walls.zelligeTileMeters), walls.dadoHeight / walls.zelligeTileMeters]} />
              </mesh>
              {/* Oiled cedar cap moulding crowning the zellige wainscot */}
              <mesh position={[p.x, walls.capMouldingY, 0]} castShadow receiveShadow>
                <boxGeometry args={[p.w, walls.capMouldingHeight, thickness + walls.capMouldingProud * 2]} />
                <PBRMaterial slot="cedar" repeat={[Math.max(1, p.w / 2), 1]} roughness={0.75} />
              </mesh>
              {/* Slim plaster bead below the cap for a stepped profile */}
              <mesh position={[p.x, walls.capMouldingY - walls.capMouldingHeight / 2 - walls.beadHeight / 2, 0]} receiveShadow>
                <boxGeometry args={[p.w - 0.01, walls.beadHeight, thickness + walls.beadProud * 2]} />
                <meshStandardMaterial color={colors.wallArchTrim} roughness={0.7} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Draped Pleated Linen 7joub Portals */}
      {sorted
        .filter((op) => op.hijab)
        .map((op) => (
          <DrapedPortalCurtains
            key={`hijab-${op.center}`}
            center={op.center}
            top={op.top}
            width={op.width}
            thickness={thickness}
            stuccoPBR={stuccoPBR}
          />
        ))}
    </group>
  );
}

