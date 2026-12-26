'use client';

import { CINEMA } from '@/config/cinema.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/**
 * Named architectural finishes for meshes whose UVs are in meters
 * (shell builders / WorldBox). One place to tune every wall, floor and wood surface.
 */
export function SurfaceMaterial({ finish, color, ...rest }) {
  const { materials: m, colors } = SCENE_CONFIG;
  switch (finish) {
    case 'concrete':
      return <PBRMaterial slot="concrete" tile={m.concrete.tile} color={color || colors.concrete} roughness={m.concrete.roughness} normalScale={m.concrete.normalScale} {...rest} />;
    case 'earth':
      return <PBRMaterial slot="earth" tile={m.earth.tile} color={color || colors.earth} roughness={m.earth.roughness} normalScale={m.earth.normalScale} {...rest} />;
    case 'charcoal':
      return <PBRMaterial slot="plaster" useAlbedo={false} tile={m.charcoal.tile} color={color || colors.charcoal} roughness={m.charcoal.roughness} normalScale={m.charcoal.normalScale} aoMapIntensity={m.charcoal.aoMapIntensity} envMapIntensity={m.charcoal.envMapIntensity} {...rest} />;
    case 'carpet':
      return <PBRMaterial slot="wool" {...m.carpet} color={color || CINEMA.colors.carpet} {...rest} />;
    case 'acoustic':
      return <PBRMaterial slot="wool" useAlbedo={false} {...m.acoustic} color={color || CINEMA.colors.fabric} {...rest} />;
    case 'timber':
      return <PBRMaterial slot="oak" {...m.timber} color={color || CINEMA.colors.timber} {...rest} />;
    case 'velvet':
      return <PBRMaterial slot="velvet" physical useAlbedo={false} {...m.velvet} color={color || CINEMA.colors.velvet} {...rest} />;
    case 'parquet':
      return <PBRMaterial slot="parquet" {...m.parquet} color={color || colors.parquet} {...rest} />;
    case 'oak':
      return <PBRMaterial slot="oak" tile={m.oak.tile} color={color || colors.oak} roughness={m.oak.roughness} normalScale={m.oak.normalScale} {...rest} />;
    case 'leather':
      return <PBRMaterial slot="leather" tile={m.leather.tile} color={color || colors.leather} roughness={m.leather.roughness} normalScale={m.leather.normalScale} {...rest} />;
    case 'stone':
      return (
        <PBRMaterial
          slot="floorStone"
          tile={m.floor.tile}
          color={color || colors.floorStone}
          roughness={m.floor.roughness}
          normalScale={m.floor.normalScale}
          envMapIntensity={m.floor.envMapIntensity}
          {...rest}
        />
      );
    case 'plaster':
    default:
      return <PBRMaterial slot="plaster" useAlbedo={false} tile={m.plaster.tile} color={color || colors.plaster} roughness={m.plaster.roughness} normalScale={m.plaster.normalScale} aoMapIntensity={m.plaster.aoMapIntensity} {...rest} />;
  }
}
