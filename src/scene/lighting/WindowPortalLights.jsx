'use client';

import { useLayoutEffect, useRef } from 'react';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';

let uniformsReady = false;
function ensureRectAreaUniforms() {
  if (uniformsReady) return;
  RectAreaLightUniformsLib.init();
  uniformsReady = true;
}

function Portal({ pos, normal, size, intensity, color, inset }) {
  const ref = useRef(null);
  const position = [pos[0] + normal[0] * inset, pos[1] + normal[1] * inset, pos[2] + normal[2] * inset];

  useLayoutEffect(() => {
    // RectAreaLight emits along its local -Z: aim it into the room.
    ref.current?.lookAt(position[0] + normal[0], position[1] + normal[1], position[2] + normal[2]);
  });

  return <rectAreaLight ref={ref} position={position} width={size[0]} height={size[1]} intensity={intensity} color={color} />;
}

/** Soft sky-bounce panels flush inside the large windows and skylight (no shadows, cheap LTC). */
export function WindowPortalLights() {
  const quality = useQualityPreset();
  const { windowPortals: cfg } = LIGHTING_CONFIG;
  ensureRectAreaUniforms();
  if (!quality.windowPortalLights) return null;

  const portals = cfg.portals.filter((p) => p.tier === 'balanced' || quality.allWindowPortals);

  return (
    <group>
      {portals.map(({ key, ...portal }) => (
        <Portal key={key} {...portal} intensity={cfg.intensity} color={cfg.color} inset={cfg.inset} />
      ))}
      <Portal
        pos={cfg.skylight.pos}
        normal={[0, -1, 0]}
        size={cfg.skylight.size}
        intensity={cfg.skylightIntensity}
        color={cfg.color}
        inset={0}
      />
    </group>
  );
}
