'use client';

import { useEffect } from 'react';
import { lockScroll } from '@/portfolio2d/motion/scrollBus';

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, video[controls], [tabindex]:not([tabindex="-1"])';

/**
 * Modal focus management: focuses the first control on open, traps Tab inside
 * the dialog, closes on Escape and restores focus to the opener on close.
 * Also locks page scroll while open.
 */
export function useDialogFocus(ref, open, onClose) {
  useEffect(() => {
    if (!open) return undefined;
    const el = ref.current;
    const opener = document.activeElement;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    lockScroll(true);
    el?.querySelector(FOCUSABLE)?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !el) return;
      const items = [...el.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      html.style.overflow = prevOverflow;
      lockScroll(false);
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [ref, open, onClose]);
}
