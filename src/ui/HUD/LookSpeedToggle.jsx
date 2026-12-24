'use client';

import { TOUCH_CONFIG } from '@/config/touch.config';
import { useText } from '@/hooks/useText';
import { useTouchStore } from '@/store/useTouchStore';
import { Segmented } from './Segmented';

/** Menu switch on phones: how fast the view turns under the finger. */
export function LookSpeedToggle() {
  const { menu } = useText();
  const lookSpeed = useTouchStore((s) => s.lookSpeed);
  const setLookSpeed = useTouchStore((s) => s.setLookSpeed);
  const options = Object.keys(TOUCH_CONFIG.lookSpeeds).map((key) => [key, menu.lookSpeeds[key]]);
  return <Segmented compact label={menu.lookSpeed} options={options} value={lookSpeed} onPick={setLookSpeed} />;
}
