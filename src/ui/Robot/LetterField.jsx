import styles from './LetterSheet.module.css';

/** One labelled line (or ruled block) of the sheet, with its correction underneath. */
export function LetterField({ name, label, error, multiline = false, autoFocusMark = false, ...props }) {
  const id = `letter-${name}`;
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        name={name}
        dir="auto"
        className={multiline ? styles.ruled : styles.line}
        data-autofocus={autoFocusMark ? '' : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
    </div>
  );
}
