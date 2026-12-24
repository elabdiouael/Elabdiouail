/** Line icons of the dialog, all on a 24 px grid (inline: no extra dependency). */
const PATHS = {
  ask: 'M5 5h14v10h-8l-4 4v-4H5zM9 9h6M9 12h4',
  site: 'M4 5h16v14H4zM4 9h16M7 7h.01M10 7h.01M7 12h5M7 15h3M15 12h2v4h-2z',
  letter: 'M4 6h16v12H4zM4 7l8 6 8-6',
  close: 'M6 6l12 12M18 6 6 18',
  again: 'M5 12a7 7 0 1 0 2.3-5.2M5 4v4h4',
  send: 'M12 18V7M7.5 11 12 6.5l4.5 4.5',
  eye: 'M3 12s3.4-6 9-6 9 6 9 6-3.4 6-9 6-9-6-9-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  door: 'M6 20V5l8-1.5v17L6 20zM14 6h4v13h-4M11 12h.01',
  page: 'M7 4h7l4 4v12H7zM14 4v4h4M10 12h5M10 15h5',
  walk: 'M12 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM10 21l2-6-2-3 1-5 3 2 2.5 1M12 15l3 6M11 7 8 9v3',
  map: 'M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7 9 4zM9 4v13M15 7v13',
  light: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M5 19l1.7-1.7M17.3 6.7 19 5',
  camera: 'M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 10.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  sound: 'M4 10v4h3.5l4.5 4V6L7.5 10zM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10',
  feather: 'M20 4c-7 0-12 4-12 11v1h1c7 0 11-5 11-12zM4 20 14 10',
  code: 'M9 8l-5 4 5 4M15 8l5 4-5 4',
};

export function RobotIcon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
