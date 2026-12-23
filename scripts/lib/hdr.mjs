/** Minimal Radiance .hdr writer (RLE) and panorama shrinking (decoded by three's HDRLoader). */
import { FloatType } from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';

function toRgbe(r, g, b, out, at) {
  const max = Math.max(r, g, b);
  if (max < 1e-32) return out.fill(0, at, at + 4);
  const exponent = Math.ceil(Math.log2(max));
  const scale = 2 ** -exponent * 255.9999;
  out[at] = r * scale;
  out[at + 1] = g * scale;
  out[at + 2] = b * scale;
  out[at + 3] = exponent + 128;
  return out;
}

/** Radiance run-length encoding of one channel of a scanline. */
function encodeChannel(row) {
  const out = [];
  let i = 0;
  while (i < row.length) {
    let run = 1;
    while (run < 127 && i + run < row.length && row[i + run] === row[i]) run += 1;
    if (run > 3) {
      out.push(128 + run, row[i]);
      i += run;
      continue;
    }
    const start = i;
    while (i < row.length && i - start < 128) {
      if (i + 3 < row.length && row[i] === row[i + 1] && row[i] === row[i + 2] && row[i] === row[i + 3]) break;
      i += 1;
    }
    out.push(i - start, ...row.subarray(start, i));
  }
  return out;
}

/** Writes a new .hdr file. `pixel(x, y)` returns linear [r, g, b]; y = 0 is the top row. */
export function encodeHdr(width, height, pixel) {
  const bytes = [Buffer.from(`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${height} +X ${width}\n`)];
  for (let y = 0; y < height; y += 1) {
    const row = new Uint8Array(width * 4);
    for (let x = 0; x < width; x += 1) toRgbe(...pixel(x, y), row, x * 4);
    bytes.push(Buffer.from([2, 2, width >> 8, width & 255]));
    for (let c = 0; c < 4; c += 1) bytes.push(Buffer.from(encodeChannel(row.filter((_, i) => i % 4 === c))));
  }
  return Buffer.concat(bytes);
}

/** Averages a panorama down by `factor`. */
export function shrinkHdr(buffer, factor) {
  const src = new HDRLoader().setDataType(FloatType).parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
  const channels = src.data.length / (src.width * src.height);
  return encodeHdr(src.width / factor, src.height / factor, (x, y) => {
    const sum = [0, 0, 0];
    for (let j = 0; j < factor * factor; j += 1) {
      const at = ((y * factor + Math.floor(j / factor)) * src.width + x * factor + (j % factor)) * channels;
      for (let c = 0; c < 3; c += 1) sum[c] += src.data[at + c] / (factor * factor);
    }
    return sum;
  });
}
