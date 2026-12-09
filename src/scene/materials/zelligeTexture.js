import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

let cachedCanvases = null;

function hash2D(ix, iy, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

const clamp255 = (v) => Math.min(255, Math.max(0, Math.round(v)));

/**
 * Hand-cut glazed zellige: every tile gets its own random surface tilt
 * (±tiltMin..tiltMax degrees) baked into the normal map, a soft beveled edge,
 * glaze color drift, and recessed matte grout (high roughness, normal pointing up).
 */
function buildCanvases() {
  const cfg = SCENE_CONFIG.zellige;
  const size = cfg.textureSize;
  const tilePx = size / cfg.tilesPerSide;
  const make = () => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    return c;
  };
  const col = make();
  const norm = make();
  const rough = make();
  const [cImg, nImg, rImg] = [col, norm, rough].map((c) => c.getContext('2d').createImageData(size, size));
  const tiltRange = THREE.MathUtils.degToRad(cfg.tiltMaxDeg - cfg.tiltMinDeg);
  const tiltMin = THREE.MathUtils.degToRad(cfg.tiltMinDeg);

  for (let y = 0; y < size; y += 1) {
    const ty = Math.floor(y / tilePx);
    const ly = (y - ty * tilePx) / tilePx;
    for (let x = 0; x < size; x += 1) {
      const tx = Math.floor(x / tilePx);
      const lx = (x - tx * tilePx) / tilePx;
      const idx = (y * size + x) * 4;
      const edge = Math.min(lx, 1 - lx, ly, 1 - ly);

      if (edge < cfg.groutWidth) {
        cImg.data.set([...cfg.groutColor, 255], idx);
        nImg.data.set([128, 128, 255, 255], idx);
        const g = clamp255(cfg.groutRoughness * 255);
        rImg.data.set([g, g, g, 255], idx);
        continue;
      }

      // Real zellige: one glaze field whose hand-fired tiles drift in tone, with rare accents.
      const accentIndex = cfg.palette.length - 1;
      const isAccent = hash2D(tx, ty, 53) < cfg.accentRatio;
      const base = isAccent
        ? cfg.palette[accentIndex]
        : cfg.palette[Math.floor(hash2D(tx, ty, 71) * accentIndex)];
      const glaze = (hash2D(tx, ty, 91) - 0.5) * cfg.glazeDrift;
      const pool = Math.sin(lx * 6.1 + tx) * Math.cos(ly * 5.3 + ty) * 5;
      const bevelT = Math.min(1, (edge - cfg.groutWidth) / (cfg.bevelWidth - cfg.groutWidth));
      const edgeShade = (1 - bevelT) * -14;
      const shade = glaze + pool + edgeShade;
      cImg.data.set([clamp255(base[0] + shade), clamp255(base[1] + shade), clamp255(base[2] + shade), 255], idx);

      // Per-tile hand-set tilt (random azimuth, 2–4°) + rounded bevel falloff toward grout
      const tilt = tiltMin + hash2D(tx, ty, 131) * tiltRange;
      const azimuth = hash2D(tx, ty, 157) * Math.PI * 2;
      let nx = Math.sin(tilt) * Math.cos(azimuth);
      let ny = Math.sin(tilt) * Math.sin(azimuth);
      if (bevelT < 1) {
        const k = (1 - bevelT) * 0.5;
        if (lx < cfg.bevelWidth) nx -= k;
        if (1 - lx < cfg.bevelWidth) nx += k;
        if (ly < cfg.bevelWidth) ny += k;
        if (1 - ly < cfg.bevelWidth) ny -= k;
      }
      const nz = Math.sqrt(Math.max(0.15, 1 - nx * nx - ny * ny));
      nImg.data.set([clamp255((nx * 0.5 + 0.5) * 255), clamp255((ny * 0.5 + 0.5) * 255), clamp255((nz * 0.5 + 0.5) * 255), 255], idx);

      const r = clamp255((cfg.roughness + hash2D(tx, ty, 181) * 0.08) * 255);
      rImg.data.set([r, r, r, 255], idx);
    }
  }
  col.getContext('2d').putImageData(cImg, 0, 0);
  norm.getContext('2d').putImageData(nImg, 0, 0);
  rough.getContext('2d').putImageData(rImg, 0, 0);
  return { col, norm, rough };
}

/** Fresh texture objects (caller owns & disposes them); canvases are generated once. */
export function createZelligeTextures(repeatX, repeatY, anisotropy) {
  if (typeof document === 'undefined') return null;
  if (!cachedCanvases) cachedCanvases = buildCanvases();
  const wrap = (canvas, isColor) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = anisotropy;
    return tex;
  };
  return {
    map: wrap(cachedCanvases.col, true),
    normalMap: wrap(cachedCanvases.norm, false),
    roughnessMap: wrap(cachedCanvases.rough, false),
  };
}
