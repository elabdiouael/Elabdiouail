import * as THREE from 'three';
import { ATMOSPHERE } from '@/config/atmosphere.config';

/** Cached procedural canvas textures for the zen courtyard. */
const cache = new Map();
const fract = (v) => v - Math.floor(v);
const rand = (i) => fract(Math.sin(i * 127.1 + 311.7) * 43758.5453);

function make(key, w, h, draw, { srgb = true, repeat = true } = {}) {
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

/** Dark basalt gravel: speckled albedo + raked-groove bump (grooves run along X). */
export function getGravelTextures() {
  const g = ATMOSPHERE.courtyard.gravel;
  const s = g.textureSize;
  const map = make('gravel-map', s, s, (ctx) => {
    ctx.fillStyle = g.base;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < s * 22; i += 1) {
      ctx.fillStyle = g.speck[i % g.speck.length];
      const r = 0.6 + rand(i) * 1.8;
      ctx.beginPath();
      ctx.arc(rand(i + 0.3) * s, rand(i + 0.7) * s, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  const lines = Math.max(1, Math.round(g.tile / g.rakePitch));
  const bumpMap = make('gravel-bump', s, s, (ctx) => {
    for (let y = 0; y < s; y += 1) {
      const v = 0.5 + 0.5 * Math.sin((y / s) * lines * Math.PI * 2);
      const c = Math.round(60 + v * 150);
      ctx.fillStyle = `rgb(${c},${c},${c})`;
      ctx.fillRect(0, y, s, 1);
    }
    for (let i = 0; i < s * 14; i += 1) {
      const c = Math.round(rand(i + 0.11) * 255);
      ctx.fillStyle = `rgba(${c},${c},${c},0.5)`;
      ctx.fillRect(rand(i + 0.5) * s, rand(i + 0.9) * s, 2, 2);
    }
  }, { srgb: false });
  return { map, bumpMap };
}

/** Tileable gentle ripple normal map (sum of sines) for the water strip. */
export function getRippleNormal() {
  const s = 128;
  return make('ripple', s, s, (ctx) => {
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y += 1) {
      for (let x = 0; x < s; x += 1) {
        const u = (x / s) * Math.PI * 2;
        const v = (y / s) * Math.PI * 2;
        const dx = Math.cos(u * 3 + v) * 0.5 + Math.cos(u * 5 - v * 2) * 0.3;
        const dy = Math.cos(v * 4 + u) * 0.5 + Math.cos(v * 2 - u * 3) * 0.3;
        const k = (y * s + x) * 4;
        img.data[k] = 128 + dx * 90;
        img.data[k + 1] = 128 + dy * 90;
        img.data[k + 2] = 255;
        img.data[k + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, { srgb: false });
}

/** Alpha card of drooping lanceolate bamboo leaves (white; tinted by material color). */
export function getBambooLeafTexture() {
  const s = ATMOSPHERE.courtyard.bamboo.textureSize;
  return make('bamboo-leaves', s, s, (ctx) => {
    ctx.clearRect(0, 0, s, s);
    for (let i = 0; i < 46; i += 1) {
      const x = s * (0.15 + rand(i) * 0.7);
      const y = s * (0.08 + rand(i + 0.4) * 0.8);
      const len = s * (0.12 + rand(i + 0.2) * 0.1);
      const ang = Math.PI / 2 + (rand(i + 0.6) - 0.5) * 1.6;
      const shade = Math.round(170 + rand(i + 0.8) * 85);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.5, len * 0.12, len, 0);
      ctx.quadraticCurveTo(len * 0.5, -len * 0.12, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }, { repeat: false });
}

/** Alpha fern frond (pinnate leaflets along a midrib, base at the bottom). */
export function getFernTexture() {
  const s = 128;
  return make('fern', s, s * 2, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2, h);
    ctx.lineTo(w / 2, 4);
    ctx.stroke();
    for (let i = 0; i < 22; i += 1) {
      const y = h - 8 - i * ((h - 16) / 22);
      const len = (w / 2 - 4) * Math.sin(Math.PI * (0.15 + (0.85 * i) / 22));
      const shade = 190 + Math.round(rand(i) * 60);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      [-1, 1].forEach((d) => {
        ctx.beginPath();
        ctx.ellipse(w / 2 + (d * len) / 2, y - 3, len / 2, 3.2, d * -0.25, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }, { repeat: false });
}

export function disposeCourtyardTextures() {
  cache.forEach((t) => t.dispose());
  cache.clear();
}
