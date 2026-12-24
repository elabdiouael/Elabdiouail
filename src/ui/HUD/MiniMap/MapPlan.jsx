'use client';

import { MINIMAP_CONFIG as MAP } from '@/config/minimap.config';
import { MUSEUM } from '@/config/museum.config';
import { ALL_EXHIBITS } from '@/data/exhibitRegistry';
import { useText } from '@/hooks/useText';
import { useGuideStore } from '@/store/useGuideStore';
import { robotPose } from '@/lib/robot/robotPose';
import { usePoseMarker } from '@/ui/HUD/MiniMap/usePoseMarker';
import { MapPin } from '@/ui/HUD/MiniMap/MapPin';
import styles from '@/ui/HUD/MiniMap/MiniMap.module.css';

const ZONES = Object.entries(MUSEUM.zones);
const { arrow } = MAP;
const coneX = Math.sin(arrow.coneHalfAngle) * arrow.coneLength;
const coneZ = -Math.cos(arrow.coneHalfAngle) * arrow.coneLength;
const CONE = `M0 0 L${-coneX} ${coneZ} A${arrow.coneLength} ${arrow.coneLength} 0 0 1 ${coneX} ${coneZ} Z`;
const s = arrow.size;
const ARROW = `M0 ${-s * 0.6} L${s * 0.42} ${s * 0.45} L0 ${s * 0.2} L${-s * 0.42} ${s * 0.45} Z`;

/**
 * Top-down museum plan in world meters: zone floors, outlines, room labels,
 * exhibit pins and the live visitor arrow + view cone. `onPick` makes the
 * pins interactive (full map overlay); without it the plan is decorative.
 */
export function MapPlan({ variant = 'corner', onPick, onHover, hoveredId }) {
  const { map } = useText();
  const markerRef = usePoseMarker(true);
  const robotRef = usePoseMarker(true, robotPose);
  const way = useGuideStore((g) => g.way);
  const pinRadius = MAP.pinRadius[variant];
  return (
    <svg className={styles.plan} viewBox={MAP.viewBox.join(' ')} role={onPick ? 'group' : 'img'} aria-label={map.plan}>
      {ZONES.map(([id, z]) => (
        <rect
          key={id}
          x={z.x[0]}
          y={z.z[0]}
          width={z.x[1] - z.x[0]}
          height={z.z[1] - z.z[0]}
          fill={MAP.darkZones.includes(id) ? MAP.colors.floorDark : MAP.colors.floor}
          stroke={MAP.colors.wall}
          strokeWidth={MAP.wallStroke}
        />
      ))}
      {MAP.labels.map((l) => (
        <text key={l.zone} x={l.x} y={l.z} className={styles.roomLabel} fill={MAP.colors.label} textAnchor="middle">
          {map.labels[l.zone]}
        </text>
      ))}
      {way && <polyline points={way.map((p) => `${p.x},${p.z}`).join(' ')} fill="none" stroke={MAP.colors.robot} strokeWidth={MAP.wayStroke} strokeDasharray={MAP.wayDash} strokeLinecap="round" />}
      {ALL_EXHIBITS.map((e) => (
        <MapPin
          key={e.id}
          exhibit={e}
          radius={pinRadius}
          color={MAP.kindColors[e.kind] ?? MAP.colors.label}
          active={hoveredId === e.id}
          onPick={onPick}
          onHover={onHover}
        />
      ))}
      <circle ref={robotRef} className={styles.marker} style={{ opacity: 0 }} r={MAP.robotRadius} fill={MAP.colors.robot} />
      <g ref={markerRef} className={styles.marker} style={{ opacity: 0 }}>
        <path d={CONE} fill={MAP.colors.cone} />
        <path d={ARROW} fill={MAP.colors.player} />
      </g>
    </svg>
  );
}
