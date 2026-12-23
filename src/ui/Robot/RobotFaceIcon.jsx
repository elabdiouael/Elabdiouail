/** Zelli's face as a small line icon: visor, eyes and fez. */
export function RobotFaceIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M11.4 3.2h9.2l1.5 7H9.9z" fill="#8c1c28" />
      <path d="M20.2 3.4c2.6.4 3.6 1.8 3.7 4.2" fill="none" stroke="#17181d" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="4" y="9.6" width="24" height="18.8" rx="9.2" fill="#f1ebdf" stroke="#c79a58" strokeWidth="1.2" />
      <rect x="7.2" y="13.2" width="17.6" height="11" rx="5.5" fill="#0b0e13" />
      <rect x="11.2" y="16" width="2.6" height="5.2" rx="1.3" fill="#a9f0d3" />
      <rect x="18.2" y="16" width="2.6" height="5.2" rx="1.3" fill="#a9f0d3" />
    </svg>
  );
}
