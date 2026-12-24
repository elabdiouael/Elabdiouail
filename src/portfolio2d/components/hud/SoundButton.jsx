'use client';

import { switchSound } from '@/portfolio2d/feel/feelStore';
import { useGameStore } from '@/store/useGameStore';
import styles from '@/portfolio2d/components/hud/SoundButton.module.css';

/** Sound on or off (also M): three strings that move while it plays. */
export function SoundButton() {
  const on = useGameStore((s) => s.soundOn);
  return (
    <button type="button" className={styles.sound} aria-pressed={on} aria-label="Sound" data-own-sound title={on ? 'Turn sound off' : 'Turn sound on'} onClick={() => switchSound(!on)}>
      <i /><i /><i />
    </button>
  );
}
