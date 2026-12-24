'use client';

import { PROFILE } from '@/data/cv';
import { Monogram } from '@/portfolio2d/components/brand/Monogram';
import { usePortfolio } from '@/portfolio2d/context';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

/** Monogram + name (back to the top) and the ⌘K palette key. */
export function HudBrand() {
  const { openPalette } = usePortfolio();
  return (
    <div className={styles.left}>
      <button type="button" className={styles.brand} onClick={() => scrollToTarget(0)} data-cursor="Back up">
        <Monogram size={30} />
        <span className={styles.brandName}>{PROFILE.name}</span>
      </button>
      <button type="button" className={styles.key} onClick={openPalette} aria-label="Open the command palette" data-cursor="Search">
        <kbd>⌘K</kbd>
      </button>
    </div>
  );
}
