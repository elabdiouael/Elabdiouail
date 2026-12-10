/**
 * Parts of one modular sofa section in its local frame: length along X, the
 * seat faces +Z, Y up. Returns [{ key, kind, size, pos, rot?, radius, tone? }]
 * — kind: plinth | seat | back | arm | pillow. Pure data, no three.js objects.
 */
export function buildSofaParts(section, cfg) {
  const { length: L } = section;
  const D = cfg.depth;
  const r = cfg.radius;
  const plinthH = cfg.plinth.height;
  const armW = cfg.armWidth;
  const left = section.armLeft ? armW : 0;
  const right = section.armRight ? armW : 0;
  const innerL = L - left - right;
  const innerX = (left - right) / 2;
  const seatBaseH = cfg.seatHeight - cfg.cushionThickness - plinthH;
  const parts = [];

  // Recessed dark plinth: the upholstery floats on a shadow line.
  parts.push({
    key: 'plinth',
    kind: 'plinth',
    size: [L - cfg.plinth.inset * 2, plinthH, D - cfg.plinth.inset * 2],
    pos: [0, plinthH / 2, 0],
    radius: 0.01,
  });

  // Upholstered base under the cushions (full length, arms sit on top of it).
  parts.push({
    key: 'base',
    kind: 'seat',
    size: [L, seatBaseH, D],
    pos: [0, plinthH + seatBaseH / 2, 0],
    radius: r,
  });

  // Seat cushions: ~0.9 m modules, slightly plump and separated by a crease.
  const seatD = D - cfg.backThickness;
  const n = Math.max(1, Math.round(innerL / 0.9));
  const w = innerL / n;
  for (let i = 0; i < n; i += 1) {
    parts.push({
      key: `seat${i}`,
      kind: 'seat',
      size: [w - 0.012, cfg.cushionThickness, seatD - 0.01],
      pos: [innerX - innerL / 2 + w * (i + 0.5), cfg.seatHeight - cfg.cushionThickness / 2, D / 2 - seatD / 2],
      radius: r * 1.4,
    });
  }

  // Back: one firm frame + loose back cushions leaning slightly back.
  const backTop = cfg.backHeight;
  parts.push({
    key: 'backFrame',
    kind: 'back',
    size: [L, backTop - plinthH - seatBaseH, cfg.backThickness * 0.55],
    pos: [0, plinthH + seatBaseH + (backTop - plinthH - seatBaseH) / 2, -D / 2 + (cfg.backThickness * 0.55) / 2],
    radius: r,
  });
  const cushionH = backTop - cfg.seatHeight - 0.04;
  for (let i = 0; i < n; i += 1) {
    parts.push({
      key: `back${i}`,
      kind: 'back',
      size: [w - 0.02, cushionH, cfg.backThickness * 0.62],
      pos: [innerX - innerL / 2 + w * (i + 0.5), cfg.seatHeight + cushionH / 2, -D / 2 + cfg.backThickness * 0.55 + 0.06],
      rot: [-0.1, 0, 0],
      radius: r * 1.6,
    });
  }

  // Arms.
  [
    [section.armLeft, -L / 2 + armW / 2],
    [section.armRight, L / 2 - armW / 2],
  ].forEach(([on, x], i) => {
    if (!on) return;
    parts.push({
      key: `arm${i}`,
      kind: 'arm',
      size: [armW, cfg.armHeight - plinthH - seatBaseH, D],
      pos: [x, plinthH + seatBaseH + (cfg.armHeight - plinthH - seatBaseH) / 2, 0],
      radius: r * 1.2,
    });
  });

  // Throw pillows: two per section, tilted against the back cushions.
  [0.22, 0.78].forEach((t, i) => {
    parts.push({
      key: `pillow${i}`,
      kind: 'pillow',
      tone: i + (section.armLeft ? 0 : 1),
      size: [0.44, 0.42, 0.13],
      pos: [innerX - innerL / 2 + innerL * t, cfg.seatHeight + 0.21, -D / 2 + cfg.backThickness + 0.1],
      rot: [-0.32, (i ? -1 : 1) * 0.12, (i ? 1 : -1) * 0.06],
      radius: 0.06,
    });
  });

  return parts;
}
