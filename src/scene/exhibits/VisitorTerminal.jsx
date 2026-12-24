'use client';

import { useMemo } from 'react';
import { PLAYER_CONFIG } from '@/config/player.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { TERMINAL_EXHIBIT } from '@/data/exhibitRegistry';
import { ROOM_LABELS } from '@/data/robot/places';
import { UI } from '@/data/ui';
import { drawTerminal } from '@/scene/exhibits/drawTerminal';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { useLanguageStore } from '@/store/useLanguageStore';

const ROOMS = Object.keys(PLAYER_CONFIG.teleports);

/** Slim anodized display on a brass foot, standing on the reception desk (E → Visitor Menu). */
export function VisitorTerminal() {
  const { reception: r, colors } = SCENE_CONFIG;
  const t = r.terminal;
  const language = useLanguageStore((s) => s.language);
  const data = useMemo(() => {
    const { inspect, prompts } = UI[language];
    return { name: inspect.terminal, title: inspect.welcome, open: `E  ${prompts.terminal}`, rooms: ROOMS.map((key) => ROOM_LABELS[key][language]), accent: colors.accentEmerald };
  }, [language, colors.accentEmerald]);
  const texture = useCanvasTexture(drawTerminal, t.canvas[0], t.canvas[1], data);
  const ref = useFocusRegistration(TERMINAL_EXHIBIT.id);
  const [w, h] = t.size;

  return (
    <group position={[t.offset[0], r.h, t.offset[1]]}>
      <mesh position={[0, t.standHeight / 2, -0.03]} castShadow>
        <boxGeometry args={[0.12, t.standHeight, 0.08]} />
        <meshStandardMaterial color="#a88a5c" metalness={0.9} roughness={0.3} />
      </mesh>
      <group position={[0, t.standHeight + h / 2, 0]} rotation={[-t.tilt, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[w + 0.02, h + 0.02, 0.014]} />
          <meshStandardMaterial color="#17191d" metalness={0.7} roughness={0.32} />
        </mesh>
        <mesh ref={ref} position={[0, 0, 0.0075]}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={t.emissive} roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
}
