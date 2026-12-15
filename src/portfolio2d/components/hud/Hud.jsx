'use client';

import { useMemo } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useActiveSection } from '@/portfolio2d/hooks/useActiveSection';
import { HudBrand } from '@/portfolio2d/components/hud/HudBrand';
import { HudChapter } from '@/portfolio2d/components/hud/HudChapter';
import { HudPersona } from '@/portfolio2d/components/hud/HudPersona';
import { DontPress } from '@/portfolio2d/components/hud/DontPress';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const { sections } = PORTFOLIO2D_CONFIG;

/**
 * Fixed cinema HUD in the four corners: brand + palette (top-left), the active
 * discipline (top-right), the chapter counter with jump dashes (bottom-left),
 * "Don't press" + "Write to me" (bottom-right).
 */
export function Hud() {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const { active } = useActiveSection(ids);
  const index = Math.max(0, ids.indexOf(active));
  const chapter = sections[index];

  return (
    <div className={styles.hud} data-chapter={chapter.id}>
      <HudBrand />
      <HudPersona persona={chapter.persona} />
      <HudChapter index={index} />
      <DontPress />
    </div>
  );
}
