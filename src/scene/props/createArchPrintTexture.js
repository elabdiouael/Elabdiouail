import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

/** Canvas line-drawing of a horseshoe arch elevation on ivory paper (2 variants). */
export function createArchPrintTexture(variant = 0) {
  if (typeof document === 'undefined') return null;
  const { printPixels: [pw, ph], printInk, printPaper, printAccents } = SCENE_CONFIG.microDetails;
  const canvas = document.createElement('canvas');
  canvas.width = pw;
  canvas.height = ph;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = printPaper;
  ctx.fillRect(0, 0, pw, ph);

  const cx = pw / 2;
  const base = ph * 0.82;
  const r = pw * (variant ? 0.22 : 0.26);
  ctx.strokeStyle = printInk;
  ctx.lineWidth = pw * 0.006;
  // Horseshoe arch (circle exceeding a semicircle) + jambs
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.86, base);
  ctx.lineTo(cx - r * 0.86, ph * 0.48);
  ctx.arc(cx, ph * 0.42, r, Math.PI * 0.82, Math.PI * 0.18);
  ctx.lineTo(cx + r * 0.86, base);
  ctx.stroke();
  // Zellige band
  const tiles = 9;
  for (let i = 0; i < tiles; i += 1) {
    ctx.fillStyle = printAccents[(i + variant) % printAccents.length];
    const tw = (r * 2.2) / tiles;
    ctx.fillRect(cx - r * 1.1 + i * tw + 2, base + ph * 0.025, tw - 4, ph * 0.03);
  }
  ctx.font = `${Math.round(pw * 0.035)}px Georgia, serif`;
  ctx.fillStyle = printInk;
  ctx.textAlign = 'center';
  ctx.fillText(variant ? 'BAB · FÈS' : 'RIAD · MARRAKECH', cx, ph * 0.95);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
