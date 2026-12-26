import styles from './ZelliMason.module.css';

/** Zelli at work: the robot companion, drawn small, pressing the next layer of earth flat. */
export function ZelliMason() {
  return (
    <svg className={styles.zelli} viewBox="0 0 96 112" aria-hidden="true">
      <g className={styles.body}>
        <ellipse cx="46" cy="78" rx="21" ry="24" fill="#f1ebdf" stroke="#d8cdb9" />
        <path d="M26 79h40v8a21 24 0 0 1-40 0z" fill="#1e3a8a" />
        <path d="M31 83l4-3 4 3-4 3zM42 83l4-3 4 3-4 3zM53 83l4-3 4 3-4 3z" fill="#c79a58" />
        <ellipse cx="46" cy="55" rx="11" ry="3" fill="#c79a58" />
        <path d="M34 8h24l4 18H30z" fill="#8c1c28" />
        <path d="M56 9c8 1 10 6 10 13" fill="none" stroke="#17181d" strokeWidth="2" strokeLinecap="round" />
        <rect x="17" y="24" width="58" height="32" rx="16" fill="#f6f1e6" stroke="#d8cdb9" />
        <rect x="23" y="29" width="46" height="22" rx="11" fill="#0b0e13" />
        <g className={styles.eyes} fill="#a9f0d3">
          <rect x="35" y="35" width="5" height="10" rx="2.5" />
          <rect x="52" y="35" width="5" height="10" rx="2.5" />
        </g>
        <circle cx="25" cy="74" r="6" fill="#f1ebdf" stroke="#d8cdb9" />
      </g>
      <g className={styles.arm}>
        <path d="M64 70l13 6" stroke="#f1ebdf" strokeWidth="9" strokeLinecap="round" />
        <path d="M78 77l5-19" stroke="#8a6234" strokeWidth="4" strokeLinecap="round" />
        <rect x="73" y="50" width="22" height="11" rx="3" fill="#c79a58" transform="rotate(14 84 55)" />
      </g>
    </svg>
  );
}
