import * as THREE from 'three';

/** Blank letter paper: blue heading rule, "To Ouael" line and ruled lines. */
export function drawLetterhead(width, height, { paper, ink }) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);
  const m = width * 0.11;
  ctx.fillStyle = ink;
  ctx.font = `italic ${Math.round(width * 0.13)}px Georgia, serif`;
  ctx.fillText('Dear Ouael,', m, height * 0.17);
  ctx.globalAlpha = 0.28;
  for (let y = height * 0.28; y < height * 0.9; y += height * 0.075) ctx.fillRect(m, y, width - 2 * m, 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
