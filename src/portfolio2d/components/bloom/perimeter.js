/** `count` places around a box of `width` × `height`, `out` px outside of it, clockwise from the top left: [x, y, turn in degrees] from its center. */
export function perimeter(width, height, count, out) {
  const w = width + out * 2;
  const h = height + out * 2;
  const total = 2 * (w + h);
  return Array.from({ length: count }, (_, i) => {
    let at = (i / count) * total;
    if (at < w) return [at - w / 2, -h / 2, 0];
    at -= w;
    if (at < h) return [w / 2, at - h / 2, 90];
    at -= h;
    if (at < w) return [w / 2 - at, h / 2, 0];
    return [-w / 2, h / 2 - (at - w), 90];
  });
}
