import * as THREE from 'three';

/** Eight-point star (khatam): two squares turned by 45 degrees. */
function star(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 16; i += 1) {
    const a = (i * Math.PI) / 8;
    const d = i % 2 ? r * 0.765 : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}

/** A band of hand-cut zellige: royal blue and emerald stars, brass hearts, cream grout. */
export function drawZellige(width, height, tiles, [blue, emerald, brass, cream]) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const step = width / tiles;
  ctx.fillStyle = cream;
  ctx.fillRect(0, 0, width, height);
  for (let i = 0; i <= tiles; i += 1) {
    const main = i % 2 ? emerald : blue;
    // Crosses between the stars, in the other color.
    ctx.fillStyle = i % 2 ? blue : emerald;
    [0, height].forEach((y) => star(ctx, (i + 0.5) * step, y, step * 0.3));
    ctx.fillStyle = main;
    star(ctx, i * step, height / 2, step * 0.44);
    ctx.fillStyle = cream;
    star(ctx, i * step, height / 2, step * 0.25);
    ctx.fillStyle = brass;
    star(ctx, i * step, height / 2, step * 0.17);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
