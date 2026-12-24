import { DEADLINES } from '@/data/robot/services';
import styles from './OrderOptions.module.css';
import tile from './tile.module.css';

/** Tiles to press in: a native checkbox or radio underneath each one. */
function Choices({ legend, type, options, isOn, onPick }) {
  return (
    <fieldset className={styles.choices}>
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o} className={`${tile.plain} ${styles.choice}`}>
          <input type={type} name={legend} checked={isOn(o)} onChange={() => onPick(o)} />
          {o}
        </label>
      ))}
    </fieldset>
  );
}

/** What the ordered website should have, and when it is needed. Both optional. */
export function OrderOptions({ service, letter, onChange }) {
  const { features, deadline } = letter;
  const toggle = (f) => onChange({ features: features.includes(f) ? features.filter((x) => x !== f) : [...features, f] });
  return (
    <>
      <Choices legend="It should have" type="checkbox" options={service.features} isOn={(f) => features.includes(f)} onPick={toggle} />
      <Choices legend="When do you need it?" type="radio" options={DEADLINES} isOn={(d) => d === deadline} onPick={(d) => onChange({ deadline: d })} />
    </>
  );
}
