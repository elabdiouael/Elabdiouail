'use client';

import { DEADLINES, deadlineText, serviceText } from '@/data/robot/services';
import { useText } from '@/hooks/useText';
import { useLanguageStore } from '@/store/useLanguageStore';
import styles from './OrderOptions.module.css';
import tile from './tile.module.css';

/** Tiles to press in: a native checkbox or radio underneath each one. `words` = what the visitor reads. */
function Choices({ legend, type, options, words, isOn, onPick }) {
  return (
    <fieldset className={styles.choices}>
      <legend>{legend}</legend>
      {options.map((o, i) => (
        <label key={o} className={`${tile.plain} ${styles.choice}`}>
          <input type={type} name={legend} checked={isOn(o)} onChange={() => onPick(o)} />
          {words[i]}
        </label>
      ))}
    </fieldset>
  );
}

/** What the ordered website should have, and when it is needed. Both optional; the order itself stays in English. */
export function OrderOptions({ service, letter, onChange }) {
  const { robot } = useText();
  const language = useLanguageStore((s) => s.language);
  const { features, deadline } = letter;
  const toggle = (f) => onChange({ features: features.includes(f) ? features.filter((x) => x !== f) : [...features, f] });
  return (
    <>
      <Choices legend={robot.features} type="checkbox" options={service.features} words={serviceText(service, language).features} isOn={(f) => features.includes(f)} onPick={toggle} />
      <Choices legend={robot.deadline} type="radio" options={DEADLINES} words={DEADLINES.map((_, i) => deadlineText(i, language))} isOn={(d) => d === deadline} onPick={(d) => onChange({ deadline: d })} />
    </>
  );
}
