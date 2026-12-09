import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

const baseCanvasCache = new Map();
const textureBundleCache = new Map();

function hash2D(ix, iy, seed = 1) {
  let n =
    Math.imul(ix, 374761393) +
    Math.imul(iy, 668265263) +
    Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function tileableValueNoise(u, v, period, seed) {
  const x = u * period;
  const y = v * period;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const ix0 = ((x0 % period) + period) % period;
  const iy0 = ((y0 % period) + period) % period;
  const ix1 = (ix0 + 1) % period;
  const iy1 = (iy0 + 1) % period;

  const v00 = hash2D(ix0, iy0, seed);
  const v10 = hash2D(ix1, iy0, seed);
  const v01 = hash2D(ix0, iy1, seed);
  const v11 = hash2D(ix1, iy1, seed);

  const nx0 = v00 + (v10 - v00) * sx;
  const nx1 = v01 + (v11 - v01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function fbmTileable(u, v, basePeriod, octaves, seed) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    sum += tileableValueNoise(u, v, period, seed + o * 17) * amp;
    norm += amp;
    amp *= 0.5;
    period *= 2;
  }
  return sum / norm;
}

function heightToNormalCanvas(heightData, size, strength = 2.0) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const out = img.data;

  const sample = (x, y) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightData[wy * size + wx];
  };

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = (sample(x + 1, y) - sample(x - 1, y)) * strength;
      const dy = (sample(x, y + 1) - sample(x, y - 1)) * strength;
      const invLen = 1 / Math.hypot(-dx, -dy, 1.0);
      const idx = (y * size + x) * 4;
      out[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      out[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      out[idx + 2] = Math.round((invLen * 0.5 + 0.5) * 255);
      out[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function makeTexture(canvas, repeatX, repeatY, isColor, clamp = false) {
  if (!canvas) return null;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

function getOrCreateCanvases(baseKey, builder) {
  if (typeof document === 'undefined') return null;
  if (!baseCanvasCache.has(baseKey)) {
    baseCanvasCache.set(baseKey, builder());
  }
  return baseCanvasCache.get(baseKey);
}

function buildBundle(baseKey, repeatX, repeatY, builder, clamp = false) {
  const cacheKey = `${baseKey}:${repeatX}:${repeatY}`;
  if (textureBundleCache.has(cacheKey)) return textureBundleCache.get(cacheKey);
  const canvases = getOrCreateCanvases(baseKey, builder);
  if (!canvases) return {};

  const bundle = {
    map: makeTexture(canvases.col, repeatX, repeatY, true, clamp),
    normalMap: makeTexture(canvases.norm, repeatX, repeatY, false, clamp),
    roughnessMap: makeTexture(canvases.rough, repeatX, repeatY, false, clamp),
  };
  textureBundleCache.set(cacheKey, bundle);
  return bundle;
}

/**
 * Hand-troweled Moroccan Tadelakt limewash plaster (organic fBM clouds, zero diagonal stripes)
 */
export function getTadelaktPBR(repeatX = 3, repeatY = 2) {
  return buildBundle('tadelakt', repeatX, repeatY, () => {
    const size = 256;
    const col = document.createElement('canvas');
    const rough = document.createElement('canvas');
    col.width = rough.width = size;
    col.height = rough.height = size;
    const cCtx = col.getContext('2d');
    const rCtx = rough.getContext('2d');
    const cImg = cCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);
    const height = new Float32Array(size * size);

    for (let y = 0; y < size; y += 1) {
      const v = y / size;
      for (let x = 0; x < size; x += 1) {
        const u = x / size;
        const cloud = fbmTileable(u, v, 4, 3, 11);
        const micro = tileableValueNoise(u, v, 16, 43);
        height[y * size + x] = cloud * 0.65 + micro * 0.35;

        const idx = (y * size + x) * 4;
        const d = (cloud - 0.5) * 22 + (micro - 0.5) * 7;
        cImg.data[idx] = Math.min(255, Math.max(0, Math.round(238 + d)));
        cImg.data[idx + 1] = Math.min(255, Math.max(0, Math.round(229 + d * 0.94)));
        cImg.data[idx + 2] = Math.min(255, Math.max(0, Math.round(213 + d * 0.85)));
        cImg.data[idx + 3] = 255;

        const rv = Math.round((0.68 + (1 - cloud) * 0.18) * 255);
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    return { col, norm: heightToNormalCanvas(height, size, 1.35), rough };
  });
}

/**
 * Oiled Walnut / European White Oak Planks (cached once per tone)
 */
export function getWoodPBR(repeatX = 4, repeatY = 8, dark = false) {
  return buildBundle(dark ? 'wood-dark' : 'wood-oak', repeatX, repeatY, () => {
    const size = 256;
    const planks = 6;
    const pw = size / planks;
    const col = document.createElement('canvas');
    const rough = document.createElement('canvas');
    col.width = rough.width = size;
    col.height = rough.height = size;
    const cCtx = col.getContext('2d');
    const rCtx = rough.getContext('2d');
    const cImg = cCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);
    const height = new Float32Array(size * size);

    const baseR = dark ? 98 : 162;
    const baseG = dark ? 64 : 124;
    const baseB = dark ? 40 : 88;

    for (let y = 0; y < size; y += 1) {
      const v = y / size;
      for (let x = 0; x < size; x += 1) {
        const p = Math.floor(x / pw);
        const lx = (x - p * pw) / pw;
        const jointV = (p * 0.37 + 0.21) % 1;
        const distJoint = Math.min(Math.abs(v - jointV), 1 - Math.abs(v - jointV));
        const isSeam = lx < 0.022 || lx > 0.978 || distJoint < 0.007;

        const boardTone = (hash2D(p, (v + 1 - jointV) % 1 > 0.5 ? 1 : 0, 211) - 0.5) * 24;
        const warp = tileableValueNoise(x / size, v, 6, 55 + p * 7) * 0.14;
        const grain = Math.sin((lx * 22 + warp * 34) * Math.PI) * 0.5 + 0.5;
        const fine = tileableValueNoise(x / size, v, 24, 83);

        height[y * size + x] = isSeam ? 0.05 : 0.72 + grain * 0.14 + fine * 0.12;

        const idx = (y * size + x) * 4;
        const shade = isSeam ? -50 : boardTone + (grain - 0.5) * 18 + (fine - 0.5) * 12;
        cImg.data[idx] = Math.min(255, Math.max(0, Math.round(baseR + shade)));
        cImg.data[idx + 1] = Math.min(255, Math.max(0, Math.round(baseG + shade * 0.85)));
        cImg.data[idx + 2] = Math.min(255, Math.max(0, Math.round(baseB + shade * 0.72)));
        cImg.data[idx + 3] = 255;

        const rVal = isSeam
          ? 0.88
          : (dark ? 0.32 : 0.36) + (1 - grain) * 0.14 + hash2D(p, 3, 251) * 0.08;
        const rv = Math.round(Math.min(0.95, rVal) * 255);
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    return { col, norm: heightToNormalCanvas(height, size, 2.1), rough };
  });
}

/**
 * Heirloom Single-Piece Moroccan Medallion Wool Rug (1:1 UV, Woven Normal, Zero Shine)
 */
/**
 * Turns flat vector rug artwork into hand-knotted wool: softened motif edges,
 * abrash (row-wise dye-lot banding), per-knot fibre noise, gentle desaturation
 * and a faint worn walk path through the middle.
 */
function weaveWool(ctx, px, cfg) {
  ctx.filter = `blur(${cfg.edgeBlurPx}px)`;
  ctx.drawImage(ctx.canvas, 0, 0, px / cfg.supersample, px / cfg.supersample);
  ctx.filter = 'none';
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const img = ctx.getImageData(0, 0, px, px);
  const d = img.data;
  for (let y = 0; y < px; y += 1) {
    const v = y / px;
    const abrash = 1 + (Math.sin(v * 23.0) * 0.5 + Math.sin(v * 61.0 + 1.3) * 0.5) * cfg.abrash;
    for (let x = 0; x < px; x += 1) {
      const u = x / px;
      const i = (y * px + x) * 4;
      const knot = ((x >> 1) + (y >> 1)) & 1 ? 1 - cfg.knotContrast : 1 + cfg.knotContrast;
      const fibre = 1 + (hash2D(x, y, 557) - 0.5) * cfg.fibreNoise;
      const wear = 1 + cfg.wear * Math.exp(-((u - 0.5) ** 2 + (v - 0.5) ** 2) * 9);
      const luma = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      const k = abrash * knot * fibre;
      for (let c = 0; c < 3; c += 1) {
        const muted = d[i + c] + (luma - d[i + c]) * cfg.desaturate;
        d[i + c] = Math.min(255, Math.max(0, (muted * k + (wear - 1) * 255 * 0.5) * cfg.warmTint[c]));
      }
    }
  }
  ctx.putImageData(img, 0, 0);
}

export function getRugPBR() {
  const key = 'heirloom-rug-pbr';
  if (textureBundleCache.has(key)) return textureBundleCache.get(key);
  const canvases = getOrCreateCanvases(key, () => {
    const size = 512;
    const { rugWool } = SCENE_CONFIG;
    const col = document.createElement('canvas');
    col.width = col.height = size * rugWool.supersample;
    const ctx = col.getContext('2d');
    ctx.scale(rugWool.supersample, rugWool.supersample);

    ctx.fillStyle = '#202b38';
    ctx.fillRect(0, 0, size, size);

    [
      [11, '#9e472a', 9],
      [23, '#e5d9c3', 4],
      [34, '#b88339', 11],
      [49, '#e5d9c3', 3],
      [57, '#144c3d', 6],
      [68, '#d9cbb3', 2],
    ].forEach(([inset, color, lw]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.strokeRect(inset, inset, size - inset * 2, size - inset * 2);
    });

    for (let i = 54; i < size - 54; i += 22) {
      ctx.fillStyle = '#cf6d40';
      ctx.fillRect(i, 30, 8, 8);
      ctx.fillRect(i, size - 38, 8, 8);
      ctx.fillRect(30, i, 8, 8);
      ctx.fillRect(size - 38, i, 8, 8);
    }

    const drawMedallion = (cx, cy, rx, ry, fill, stroke, lw = 3) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx - rx, cy);
      ctx.closePath();
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
    };

    drawMedallion(size / 2, size / 2, 132, 145, '#9c4327', '#e5d9c3', 4);
    drawMedallion(size / 2, size / 2, 92, 102, '#1d324c', '#cf9645', 3);
    drawMedallion(size / 2, size / 2, 51, 57, '#e5d9c3', '#144c3d', 3);
    drawMedallion(size / 2, size / 2, 21, 24, '#a64a2c', null);

    [
      [118, 118],
      [size - 118, 118],
      [118, size - 118],
      [size - 118, size - 118],
      [size / 2, 98],
      [size / 2, size - 98],
      [102, size / 2],
      [size - 102, size / 2],
    ].forEach(([px, py], idx) => {
      drawMedallion(px, py, 25, 25, idx % 2 === 0 ? '#b85b35' : '#bf8b3b', '#e5d9c3', 2);
      drawMedallion(px, py, 10, 10, '#202b38', null);
    });

    weaveWool(ctx, col.width, rugWool);

    const nSize = 128;
    const height = new Float32Array(nSize * nSize);
    for (let y = 0; y < nSize; y += 1) {
      for (let x = 0; x < nSize; x += 1) {
        // Hand-tied knot grid: alternating knot rows + random pile height (no directional streaks).
        height[y * nSize + x] = 0.5 + ((x + y) & 1) * 0.12 + (hash2D(x, y, 521) - 0.5) * 0.4;
      }
    }
    return { col, norm: heightToNormalCanvas(height, nSize, 2.2), rough: null };
  });
  if (!canvases) return {};

  const bundle = {
    map: makeTexture(canvases.col, 1, 1, true, true),
    normalMap: makeTexture(canvases.norm, 18, 12, false),
  };
  textureBundleCache.set(key, bundle);
  return bundle;
}

/**
 * Woven Moroccan Kilim Fabric for Accent Cushions & Poufs
 */
export function getKilimPBR() {
  return buildBundle('kilim', 1, 1, () => {
    const size = 256;
    const col = document.createElement('canvas');
    col.width = col.height = size;
    const ctx = col.getContext('2d');
    ctx.fillStyle = '#b44d2a';
    ctx.fillRect(0, 0, size, size);

    const bands = ['#d98f43', '#ece1cd', '#1d3768', '#ece1cd', '#0c5945'];
    for (let y = 24; y < size - 24; y += 42) {
      ctx.strokeStyle = bands[((y / 42) | 0) % bands.length];
      ctx.lineWidth = 8;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const py = y + (x % 32 === 0 ? -9 : 9);
        if (x === 0) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.stroke();
    }
    weaveWool(ctx, size, { ...SCENE_CONFIG.rugWool, supersample: 1, wear: 0 });
    return { col, norm: getOrCreateCanvases('fabric', () => ({}))?.norm || null, rough: null };
  });
}

/**
 * Carved Moroccan Gebs Stucco Architrave Frieze
 */
export function getStuccoFriezePBR(repeatX = 5, repeatY = 1) {
  return buildBundle('stucco', repeatX, repeatY, () => {
    const size = 128;
    const col = document.createElement('canvas');
    col.width = col.height = size;
    const ctx = col.getContext('2d');
    ctx.fillStyle = '#e7dcc8';
    ctx.fillRect(0, 0, size, size);

    const height = new Float32Array(size * size).fill(0.45);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        if (y < 10 || y > size - 10) {
          height[y * size + x] = 0.85;
        } else {
          const cx = ((x % 32) - 16) / 16;
          const cy = (y - size / 2) / 38;
          const r = Math.hypot(cx, cy);
          if (Math.abs(r - 0.72) < 0.14 || Math.abs(r - 0.34) < 0.12) {
            height[y * size + x] = 0.9;
          }
        }
      }
    }
    ctx.fillStyle = '#6c4529';
    ctx.fillRect(0, 0, size, 9);
    ctx.fillRect(0, size - 9, size, 9);
    return { col, norm: heightToNormalCanvas(height, size, 2.5), rough: null };
  });
}
