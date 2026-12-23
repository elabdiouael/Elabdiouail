import { DEADLINES } from '@/data/robot/services';
import styles from './LetterSheet.module.css';

/** What the ordered website should have, and when it is needed. Both optional. */
export function OrderOptions({ service, letter, onChange }) {
  const toggle = (feature) => onChange({ features: letter.features.includes(feature) ? letter.features.filter((f) => f !== feature) : [...letter.features, feature] });
  return (
    <>
      <fieldset className={styles.options}>
        <legend>It should have</legend>
        {service.features.map((f) => (
          <label key={f} className={styles.check}>
            <input type="checkbox" checked={letter.features.includes(f)} onChange={() => toggle(f)} />
            {f}
          </label>
        ))}
      </fieldset>
      <div className={styles.field}>
        <label htmlFor="letter-deadline">When do you need it?</label>
        <select id="letter-deadline" className={styles.line} value={letter.deadline} onChange={(e) => onChange({ deadline: e.target.value })}>
          {DEADLINES.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
    </>
  );
}
