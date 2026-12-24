import styles from '@/portfolio2d/components/demo/Demo.module.css';

/** Glass panel frame shared by every live demo: title, "live simulation" tag, note, body. */
export function DemoPanel({ title, note, children, label }) {
  return (
    <section className={styles.panel} aria-label={label ?? title} data-no-shock data-hologram>
      <div className={styles.top}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.tag}>Live, simulated</span>
      </div>
      {note && <p className={styles.note}>{note}</p>}
      {children}
    </section>
  );
}
