'use client';

import { PROFILE } from '@/data/cv';
import { Monogram } from '@/portfolio2d/components/brand/Monogram';
import { usePortfolio } from '@/portfolio2d/context';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

/** Top-left: monogram + name (back to the top) and the ⌘K palette key. */
export function HudBrand() {
  const { openPalette } = usePortfolio();
  return (
    <div className={`${styles.corner} ${styles.tl}`}>
      <button type="button" className={styles.brand} onClick={() => scrollToTarget(0)} data-cursor="TOP">
        <Monogram size={30} />
        <span className={styles.brandName}>{PROFILE.name}</span>
      </button>
      <button type="button" className={styles.key} onClick={openPalette} aria-label="Open the command palette" data-cursor="SEARCH">
        <kbd>⌘K</kbd>
      </button>
    </div>
  );
}
