import * as THREE from 'three';

/** Lazily generated, cached canvas textures for baked light & shadow decals. */
const cache = new Map();

function canvasTexture(key, size, draw, colorSpace = THREE.SRGBColorSpace) {
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = colorSpace;
  cache.set(key, tex);
  return tex;
}

/**
 * IES-style architectural wall-wash: a soft parabolic scallop starting just under
 * the track head, a smooth multi-stop decay down the wall and wide feathered sides
 * (no circular rim). v = 0 at the fixture, 1 at the bottom of the decal.
 */
export const getWallWashTexture = (size) =>
  canvasTexture(`wash-ies-${size}`, size, (ctx, s) => {
    const { smoothstep } = THREE.MathUtils;
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y += 1) {
      for (let x = 0; x < s; x += 1) {
        const u = (x / (s - 1)) * 2 - 1;
        const v = y / (s - 1);
        const top = 0.03 + 0.2 * u * u; // scallop cut-off
        const above = smoothstep(v, top - 0.03, top + 0.09);
        const t = Math.max(0, v - top);
        const decay = 1 / (1 + 4.5 * t) ** 2 + 0.18 * (1 - smoothstep(t, 0.2, 0.85));
        const width = 0.5 + 0.55 * Math.min(1, v * 1.4);
        const lateral = Math.exp(-((u / width) ** 2) * 2.2) * (1 - smoothstep(Math.abs(u), 0.82, 1));
        const bottom = 1 - smoothstep(v, 0.7, 1);
        // IES photometry: a brighter caustic rim just below the scallop cut-off.
        const ring = 0.38 * Math.exp(-(((v - top - 0.07) / 0.04) ** 2)) * Math.exp(-((u / 0.7) ** 2) * 1.5);
        const a = Math.min(1, above * (decay + ring) * lateral * bottom * 1.15);
        const i = (y * s + x) * 4;
        img.data[i] = 255;
        img.data[i + 1] = 255;
        img.data[i + 2] = 255;
        img.data[i + 3] = Math.round(a * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
  });

/** Vertical cove glow: bright at both edges (concealed LEDs), fading toward the middle. */
export const getCoveGlowTexture = (size) =>
  canvasTexture(`cove-${size}`, size, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,255,255,0.18)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.06)');
    g.addColorStop(0.72, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,1)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });

/** Soft rectangular drop shadow for frames floating off a wall. */
export const getDropShadowTexture = (size) =>
  canvasTexture(`drop-${size}`, size, (ctx, s) => {
    const pad = s * 0.1;
    ctx.filter = `blur(${Math.round(s * 0.06)}px)`;
    ctx.fillStyle = '#000';
    ctx.fillRect(pad, pad, s - pad * 2, s - pad * 2);
  });

/** Soft white rectangle (same footprint as the drop shadow) for additive floor glows. */
export const getSoftRectGlowTexture = (size) =>
  canvasTexture(`softrect-${size}`, size, (ctx, s) => {
    const pad = s * 0.18;
    ctx.filter = `blur(${Math.round(s * 0.09)}px)`;
    ctx.fillStyle = '#fff';
    ctx.fillRect(pad, pad, s - pad * 2, s - pad * 2);
  });

/** Upward fan of light from a ground-recessed uplight (courtyard foliage & fence). */
export const getUplightTexture = (size) =>
  canvasTexture(`uplight-${size}`, size, (ctx, s) => {
    // Elliptical falloff that reaches zero at the side edges and the top (no visible quad).
    ctx.translate(s / 2, s);
    ctx.scale(1, 2);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-s / 2, -s / 2, s, s / 2);
  });
