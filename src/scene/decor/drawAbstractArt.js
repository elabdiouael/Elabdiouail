/**
 * Generated abstract prints (warm modernist compositions) for the framed art.
 * `style`: arches | sun | bands | blocks; `palette` = [paper, a, b, c].
 * Paper grain + soft ink edges keep them from reading as flat vector fills.
 */
/** Paper tone + grain; (ox, oy) = absolute canvas offset (image data ignores transforms). */
function paper(ctx, w, h, color, ox, oy) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(ox, oy, w, h);
  let seed = 7;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const n = ((seed / 2147483647) - 0.5) * 10;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  ctx.putImageData(img, ox, oy);
}

const STYLES = {
  arches(ctx, w, h, [, a, b, c]) {
    const base = h * 0.82;
    [[0.3, 0.2, a], [0.62, 0.24, b], [0.47, 0.13, c]].forEach(([x, r, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(w * x - w * r, base);
      ctx.lineTo(w * x - w * r, base - h * 0.32);
      ctx.arc(w * x, base - h * 0.32, w * r, Math.PI, 0);
      ctx.lineTo(w * x + w * r, base);
      ctx.fill();
    });
    ctx.fillStyle = c;
    ctx.fillRect(w * 0.08, base, w * 0.84, h * 0.012);
  },
  sun(ctx, w, h, [, a, b, c]) {
    ctx.fillStyle = c;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    ctx.fillStyle = a;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.62, w * 0.28, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = b;
    for (let i = 0; i < 4; i += 1) ctx.fillRect(w * 0.12, h * (0.7 + i * 0.065), w * 0.76, h * 0.022);
  },
  bands(ctx, w, h, [, a, b, c]) {
    [a, b, c, b].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(w * (0.25 + i * 0.17), h * 0.5, w * 0.09, h * 0.36, 0, 0, Math.PI * 2);
      ctx.globalAlpha = i === 3 ? 0.55 : 0.92;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  },
  blocks(ctx, w, h, [, a, b, c]) {
    ctx.fillStyle = a;
    ctx.fillRect(w * 0.12, h * 0.1, w * 0.5, h * 0.46);
    ctx.fillStyle = b;
    ctx.fillRect(w * 0.4, h * 0.42, w * 0.48, h * 0.38);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(w * 0.3, h * 0.72, w * 0.13, 0, Math.PI * 2);
    ctx.fill();
  },
};

/** Mat board (fraction `mat` of the width), bevel shadow, then the print inside it. */
export function drawAbstractArt(ctx, w, h, { style, palette, mat, matColor }) {
  const m = Math.round(w * mat);
  ctx.fillStyle = matColor;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(60, 45, 30, 0.18)';
  ctx.fillRect(m - 3, m - 3, w - 2 * m + 6, h - 2 * m + 6);
  const iw = w - 2 * m;
  const ih = h - 2 * m;
  ctx.save();
  ctx.translate(m, m);
  ctx.beginPath();
  ctx.rect(0, 0, iw, ih);
  ctx.clip();
  paper(ctx, iw, ih, palette[0], m, m);
  ctx.filter = 'blur(0.8px)';
  (STYLES[style] || STYLES.blocks)(ctx, iw, ih, palette);
  ctx.restore();
}
