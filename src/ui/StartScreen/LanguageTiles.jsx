'use client';

import { LANGUAGES } from '@/data/ui';
import { useText } from '@/hooks/useText';
import { useLanguageStore } from '@/store/useLanguageStore';
import { RobotFaceIcon } from '@/ui/Robot/RobotFaceIcon';
import tile from '@/ui/Robot/tile.module.css';
import styles from './LanguageTiles.module.css';

/** Zelli's first question, already while the museum loads: which language shall we speak? */
export function LanguageTiles() {
  const { start } = useText();
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  return (
    <fieldset className={styles.languages}>
      <legend className={styles.question}>
        <RobotFaceIcon size={24} />
        {start.language}
      </legend>
      <div className={styles.tiles}>
        {LANGUAGES.map(({ code, name, tag }) => (
          <button key={code} type="button" lang={tag} className={tile.plain} aria-pressed={language === code} onClick={() => setLanguage(code)}>
            {name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
