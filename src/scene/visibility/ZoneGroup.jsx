'use client';

import { useLayoutEffect, useRef } from 'react';
import { registerZoneObject } from './zoneRegistry';
import { zoneAt } from './zoneGraph';

/** Group of room contents hidden by the ZoneCuller when its room cannot be seen. `at` = [x, z]. */
export function ZoneGroup({ at, children }) {
  const ref = useRef(null);
  const zone = zoneAt(at[0], at[1]);
  useLayoutEffect(() => (zone ? registerZoneObject(zone, ref.current) : undefined), [zone]);
  return <group ref={ref}>{children}</group>;
}
