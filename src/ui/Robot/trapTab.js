const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, select';

/** onKeyDown of a dialog: keeps Tab inside it. */
export function trapTab(e) {
  if (e.key !== 'Tab') return;
  const nodes = [...e.currentTarget.querySelectorAll(FOCUSABLE)];
  const edge = e.shiftKey ? nodes[0] : nodes[nodes.length - 1];
  if (document.activeElement !== edge) return;
  e.preventDefault();
  (e.shiftKey ? nodes[nodes.length - 1] : nodes[0]).focus();
}
