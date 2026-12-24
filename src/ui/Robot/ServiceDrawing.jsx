/** What each kind of website looks like, drawn in a few lines (services.js ids). */
const DRAWINGS = {
  simple: <><path d="M15 21h18M15 27h12" /><rect x="15" y="33" width="26" height="9" fill="var(--tint)" /></>,
  dynamic: <><rect x="15" y="21" width="11" height="9" fill="var(--tint)" /><path d="M15 36h11M15 41h8M31 41l1-5 9-9 4 4-9 9z" /></>,
  ecommerce: <><path d="M19 27h18l2 15H17z" fill="var(--tint)" /><path d="M23 30v-5a5 5 0 0 1 10 0v5" /></>,
  enterprise: <><path d="M15 21v21M20 42v-8M27 42V29M34 42v-5M41 42V24" /><circle cx="41" cy="22" r="1.5" fill="var(--tint)" /></>,
};

export function ServiceDrawing({ id }) {
  return (
    <svg width="56" height="50" viewBox="0 0 56 52" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="6" width="42" height="42" rx="3" />
      <path d="M7 15h42M12 10.5h.01M17 10.5h.01" />
      {DRAWINGS[id]}
    </svg>
  );
}
