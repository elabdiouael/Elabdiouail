'use client';

import { useEffect, useState } from 'react';
import { BOOT_CONFIG } from '@/config/device.config';
import { bootShare } from './bootProgress';

const CHECK_MS = 1000;

/** True once the museum has been stuck, or simply loading, for too long. */
export function useSlowBoot(waiting) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!waiting) return undefined;
    let last = -1;
    let stuck = 0;
    let total = 0;
    const timer = setInterval(() => {
      const share = bootShare();
      total += 1;
      stuck = share > last ? 0 : stuck + 1;
      last = Math.max(last, share);
      if (stuck >= BOOT_CONFIG.stallSeconds || total >= BOOT_CONFIG.slowSeconds) setSlow(true);
    }, CHECK_MS);
    return () => clearInterval(timer);
  }, [waiting]);

  return waiting && slow;
}
