'use client';

import { useLayoutEffect, useRef } from 'react';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';

/** Downward spot whose target is placed relative to its own position. */
function AimedSpot({ position, aim, color, ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const light = ref.current;
    if (!light) return;
    light.target.position.set(position[0] + aim[0], position[1] + aim[1], position[2] + aim[2]);
    light.target.updateMatrixWorld();
  });
  return <spotLight ref={ref} position={position} color={color} {...props} />;
}

/** ~2700K practical lights: chandelier, sedari lamps, soffit, desk lamp pool, recessed cans. */
export function PracticalLights() {
  const { practicals: p } = LIGHTING_CONFIG;
  const { desk, floorLayers } = SCENE_CONFIG;
  const quality = useQualityPreset();
  const deskSurfaceY = floorLayers.stoneTopY + desk.plinthHeight + desk.pedestalHeight + desk.topSlabThickness;
  const deskLampPos = [
    desk.position[0] + p.deskLamp.offset[0],
    deskSurfaceY + p.deskLamp.offset[1],
    desk.position[2] + p.deskLamp.offset[2],
  ];

  return (
    <group>
      <pointLight position={p.chandelier.pos} intensity={p.chandelier.intensity} color={p.chandelier.color} distance={p.chandelier.distance} decay={p.chandelier.decay} />
      {p.sedariLamps.positions.map((pos) => (
        <pointLight key={pos.join()} position={pos} intensity={p.sedariLamps.intensity} color={p.warmColor} distance={p.sedariLamps.distance} decay={p.sedariLamps.decay} />
      ))}
      <pointLight position={p.soffit.pos} intensity={p.soffit.intensity} color={p.soffit.color} distance={p.soffit.distance} decay={p.soffit.decay} />

      {/* Warm pool of light from the brass desk lamp onto the portfolio tablet */}
      <AimedSpot
        position={deskLampPos}
        aim={p.deskLamp.aimOffset}
        color={p.warmColor}
        intensity={p.deskLamp.intensity}
        angle={p.deskLamp.angle}
        penumbra={p.deskLamp.penumbra}
        distance={p.deskLamp.distance}
        decay={p.deskLamp.decay}
      />

      {quality.practicalSpots &&
        p.recessedSpots.positions.map((pos) => (
          <AimedSpot
            key={pos.join()}
            position={pos}
            aim={[0, -1, 0]}
            color={p.warmColor}
            intensity={p.recessedSpots.intensity}
            angle={p.recessedSpots.angle}
            penumbra={p.recessedSpots.penumbra}
            distance={p.recessedSpots.distance}
            decay={p.recessedSpots.decay}
          />
        ))}
    </group>
  );
}
