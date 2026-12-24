'use client';

import { useMemo } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { DontPress } from '@/portfolio2d/components/hud/DontPress';
import { HudBrand } from '@/portfolio2d/components/hud/HudBrand';
import { HudRoute } from '@/portfolio2d/components/hud/HudRoute';
import { useActiveSection } from '@/portfolio2d/hooks/useActiveSection';
import { useWorldOnScreen } from '@/portfolio2d/hooks/useWorldOnScreen';
import { useWorldTheme } from '@/portfolio2d/hooks/useWorldTheme';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const { sections } = PORTFOLIO2D_CONFIG;

/** The one bar that stays: who, where on the route, and the two buttons. `rootRef` takes the colours of the world on screen. */
export function Hud({ rootRef }) {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const { active } = useActiveSection(ids);
  const index = useWorldOnScreen(Math.max(0, ids.indexOf(active)));
  useWorldTheme(rootRef, ids[index]);

  return (
    <header className={styles.hud}>
      <HudBrand />
      <HudRoute index={index} />
      <DontPress />
    </header>
  );
}
