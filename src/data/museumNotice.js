/** Why the 3D museum did not open, and what the visitor can do about it. */
export const MUSEUM_NOTICE = {
  lost: {
    title: 'The 3D museum stopped',
    text: 'The graphics card ran out of memory or was reset. Close other tabs and heavy programs, then try the lighter version.',
  },
  failed: {
    title: 'The 3D museum could not open',
    text: 'Part of it did not load. Check the connection, then try the lighter version.',
  },
  unsupported: {
    title: 'This browser has 3D switched off',
    text: 'The museum needs WebGL 2. In the browser settings, search for “graphics acceleration” (or “hardware acceleration”), switch it on and restart the browser. An up-to-date Chrome, Edge, Firefox or Safari works.',
  },
};

/** On the entrance, when the browser draws 3D without the graphics card. */
export const SOFTWARE_GPU_TIP = 'It will be slow: this browser is not using your graphics card. Switch on “graphics acceleration” in its settings and restart it.';
