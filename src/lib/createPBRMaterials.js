import * as THREE from 'three';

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
 * Hand-Cut Glazed Moroccan Zellige Mosaic (edge-to-edge tiles + per-tile normal tilt)
 */
export function getZelligePBR(repeatX = 4, repeatY = 1.5) {
  return buildBundle('zellige', repeatX, repeatY, () => {
    const size = 256;
    const tiles = 8;
    const tilePx = size / tiles;
    const col = document.createElement('canvas');
    const norm = document.createElement('canvas');
    const rough = document.createElement('canvas');
    col.width = norm.width = rough.width = size;
    col.height = norm.height = rough.height = size;
    const cCtx = col.getContext('2d');
    const nCtx = norm.getContext('2d');
    const rCtx = rough.getContext('2d');
    const cImg = cCtx.createImageData(size, size);
    const nImg = nCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);

    const palette = [
      [13, 94, 74],
      [18, 112, 88],
      [22, 84, 70],
      [232, 224, 206],
      [221, 211, 191],
      [28, 62, 118],
    ];

    for (let y = 0; y < size; y += 1) {
      const ty = Math.floor(y / tilePx);
      const ly = (y - ty * tilePx) / tilePx;
      for (let x = 0; x < size; x += 1) {
        const tx = Math.floor(x / tilePx);
        const lx = (x - tx * tilePx) / tilePx;
        const idx = (y * size + x) * 4;
        const edgeDist = Math.min(lx, 1 - lx, ly, 1 - ly);
        const isGrout = edgeDist < 0.045;
        const isBevel = !isGrout && edgeDist < 0.105;

        const rHash = hash2D(tx, ty, 71);
        const isAccent = (tx + ty) % 4 === 0 && tx % 2 === 0;
        const baseRgb = isAccent
          ? palette[5]
          : (tx + ty) % 2 === 0
            ? palette[Math.floor(rHash * 3)]
            : palette[3 + Math.floor(rHash * 2)];

        const glazeVar = (hash2D(tx, ty, 91) - 0.5) * 18;
        const ripple = (tileableValueNoise(x / size, y / size, 24, 19) - 0.5) * 10;

        if (isGrout) {
          cImg.data[idx] = 202;
          cImg.data[idx + 1] = 193;
          cImg.data[idx + 2] = 178;
          cImg.data[idx + 3] = 255;
          nImg.data[idx] = 128;
          nImg.data[idx + 1] = 128;
          nImg.data[idx + 2] = 255;
          nImg.data[idx + 3] = 255;
          rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = 228;
          rImg.data[idx + 3] = 255;
        } else {
          const edgeDarken = isBevel ? -12 : 0;
          cImg.data[idx] = Math.min(255, Math.max(0, Math.round(baseRgb[0] + glazeVar + ripple + edgeDarken)));
          cImg.data[idx + 1] = Math.min(255, Math.max(0, Math.round(baseRgb[1] + glazeVar + ripple + edgeDarken)));
          cImg.data[idx + 2] = Math.min(255, Math.max(0, Math.round(baseRgb[2] + glazeVar + ripple + edgeDarken)));
          cImg.data[idx + 3] = 255;

          let nx = (hash2D(tx, ty, 131) - 0.5) * 0.24 + ripple / 80;
          let ny = (hash2D(tx, ty, 157) - 0.5) * 0.24 + ripple / 80;
          if (isBevel) {
            if (lx < 0.105) nx -= 0.45;
            if (1 - lx < 0.105) nx += 0.45;
            if (ly < 0.105) ny -= 0.45;
            if (1 - ly < 0.105) ny += 0.45;
          }
          const nz = Math.sqrt(Math.max(0.2, 1 - nx * nx - ny * ny));
          nImg.data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
          nImg.data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
          nImg.data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
          nImg.data[idx + 3] = 255;

          const rv = Math.round((0.14 + hash2D(tx, ty, 181) * 0.1) * 255);
          rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
          rImg.data[idx + 3] = 255;
        }
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    nCtx.putImageData(nImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    return { col, norm, rough };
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
 * Honed Cream Travertine / Limestone Slabs (cached once)
 */
export function getTravertinePBR(repeatX = 5, repeatY = 5) {
  return buildBundle('travertine', repeatX, repeatY, () => {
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
      const ly = (y % 128) / 128;
      for (let x = 0; x < size; x += 1) {
        const u = x / size;
        const lx = (x % 128) / 128;
        const isJoint = lx < 0.012 || lx > 0.988 || ly < 0.012 || ly > 0.988;

        const vein = fbmTileable(u, v * 2, 4, 3, 307);
        const pores = tileableValueNoise(u, v, 16, 331);
        const slabVar = (hash2D(Math.floor(x / 128), Math.floor(y / 128), 349) - 0.5) * 10;

        height[y * size + x] = isJoint ? 0.15 : 0.78 + vein * 0.12 + pores * 0.08;

        const idx = (y * size + x) * 4;
        const d = isJoint ? -32 : slabVar + (vein - 0.5) * 20 + (pores - 0.5) * 8;
        cImg.data[idx] = Math.min(255, Math.max(0, Math.round(230 + d)));
        cImg.data[idx + 1] = Math.min(255, Math.max(0, Math.round(218 + d * 0.92)));
        cImg.data[idx + 2] = Math.min(255, Math.max(0, Math.round(200 + d * 0.84)));
        cImg.data[idx + 3] = 255;

        const rv = Math.round((isJoint ? 0.88 : 0.36 + (1 - vein) * 0.16) * 255);
        rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
        rImg.data[idx + 3] = 255;
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    return { col, norm: heightToNormalCanvas(height, size, 1.8), rough };
  });
}

/**
 * Woven Linen / Bouclé Fabric (cached once)
 */
export function getFabricPBR(repeatX = 10, repeatY = 10) {
  return buildBundle('fabric', repeatX, repeatY, () => {
    const size = 128;
    const col = document.createElement('canvas');
    col.width = col.height = size;
    const cCtx = col.getContext('2d');
    const cImg = cCtx.createImageData(size, size);
    const height = new Float32Array(size * size);

    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const warp = Math.sin((x / 2.5) * Math.PI) * 0.5 + 0.5;
        const weft = Math.sin((y / 2.5) * Math.PI) * 0.5 + 0.5;
        const weave = ((x >> 1) + (y >> 1)) % 2 === 0 ? warp * 0.7 + weft * 0.3 : weft * 0.7 + warp * 0.3;
        const slub = tileableValueNoise(x / size, y / size, 12, 401);
        const h = weave * 0.7 + slub * 0.3;
        height[y * size + x] = h;

        const idx = (y * size + x) * 4;
        const v = Math.round(234 + (h - 0.5) * 28);
        cImg.data[idx] = v;
        cImg.data[idx + 1] = Math.round(v * 0.985);
        cImg.data[idx + 2] = Math.round(v * 0.96);
        cImg.data[idx + 3] = 255;
      }
    }
    cCtx.putImageData(cImg, 0, 0);
    return { col, norm: heightToNormalCanvas(height, size, 1.8), rough: null };
  });
}

/**
 * Heirloom Single-Piece Moroccan Medallion Wool Rug (1:1 UV, Woven Normal, Zero Shine)
 */
export function getRugPBR() {
  const key = 'heirloom-rug-pbr';
  if (textureBundleCache.has(key)) return textureBundleCache.get(key);
  const canvases = getOrCreateCanvases(key, () => {
    const size = 512;
    const col = document.createElement('canvas');
    col.width = col.height = size;
    const ctx = col.getContext('2d');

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

    for (let i = 0; i < 900; i += 1) {
      const x = Math.floor(hash2D(i, 1, 503) * size);
      const y = Math.floor(hash2D(i, 2, 509) * size);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(235, 226, 208, 0.08)' : 'rgba(22, 30, 40, 0.09)';
      ctx.fillRect(x, y, 8 + (i % 14), 2);
    }

    const nSize = 128;
    const height = new Float32Array(nSize * nSize);
    for (let y = 0; y < nSize; y += 1) {
      for (let x = 0; x < nSize; x += 1) {
        height[y * nSize + x] =
          (Math.sin(x * 1.6) * 0.35 + Math.sin(y * 2.2) * 0.35) * 0.5 +
          0.5 +
          (hash2D(x, y, 521) - 0.5) * 0.35;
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
