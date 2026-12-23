'use client';

import { useEffect } from 'react';
import { TOUCH_CONFIG } from '@/config/touch.config';
import { lookBy, releaseTouchMove, touchMove } from '@/lib/touchInput';
import { useTouchStore } from '@/store/useTouchStore';

const { joystick: J, moveZone, look, lookSpeeds, tap } = TOUCH_CONFIG;

/** Stick offset in px → walking input, and the clamped offset to draw. */
function steer(dx, dy) {
  const length = Math.hypot(dx, dy);
  const push = Math.min(1, length / J.radius);
  const amount = push <= J.deadZone ? 0 : ((push - J.deadZone) / (1 - J.deadZone)) ** J.curve;
  const unit = length ? 1 / length : 0;
  touchMove.x = dx * unit * amount;
  touchMove.y = dy * unit * amount;
  touchMove.sprint = push >= J.sprintFrom;
  return [dx * unit * push * J.radius, dy * unit * push * J.radius];
}

/**
 * Two-thumb control on `surface`: the first finger on the left walks with a joystick that
 * appears under it, any other finger turns the head, a short tap calls `onTap(x, y)`.
 * The stick is moved through its refs, so walking never re-renders React.
 */
export function useTouchGestures({ surface, base, knob, onTap }) {
  useEffect(() => {
    const element = surface.current;
    const fingers = new Map();
    const walker = () => [...fingers.values()].some((f) => f.walk);

    const place = (x, y) => {
      base.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      base.current.dataset.held = 'true';
    };
    const rest = () => {
      releaseTouchMove();
      base.current.style.transform = '';
      delete base.current.dataset.held;
      knob.current.style.transform = '';
    };

    const onDown = (event) => {
      event.preventDefault();
      element.setPointerCapture(event.pointerId);
      const { clientX: x, clientY: y } = event;
      const walk = x < window.innerWidth * moveZone && !walker();
      fingers.set(event.pointerId, { walk, x0: x, y0: y, x, y, moved: 0, time: event.timeStamp });
      if (walk) place(x, y);
    };
    const onMove = (event) => {
      const f = fingers.get(event.pointerId);
      if (!f) return;
      const { clientX: x, clientY: y } = event;
      f.moved = Math.max(f.moved, Math.hypot(x - f.x0, y - f.y0));
      if (f.walk) {
        const [kx, ky] = steer(x - f.x0, y - f.y0);
        knob.current.style.transform = `translate3d(${kx}px, ${ky}px, 0)`;
      } else {
        // Finger to the left = look left, finger up = look up.
        const speed = lookSpeeds[useTouchStore.getState().lookSpeed];
        lookBy((x - f.x) * look.x * speed, (y - f.y) * look.y * speed);
      }
      f.x = x;
      f.y = y;
    };
    const onUp = (event) => {
      const f = fingers.get(event.pointerId);
      if (!f) return;
      fingers.delete(event.pointerId);
      if (f.walk) rest();
      const isTap = f.moved < tap.move && event.timeStamp - f.time < tap.ms;
      if (isTap && event.type === 'pointerup') onTap(event.clientX, event.clientY);
    };

    const events = { pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp };
    Object.entries(events).forEach(([type, fn]) => element.addEventListener(type, fn));
    return () => {
      Object.entries(events).forEach(([type, fn]) => element.removeEventListener(type, fn));
      releaseTouchMove();
    };
  }, [surface, base, knob, onTap]);
}
