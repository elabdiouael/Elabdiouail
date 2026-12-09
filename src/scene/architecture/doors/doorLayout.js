import * as THREE from 'three';
import { DOORS_CONFIG } from '@/config/doors.config';
import { MUSEUM } from '@/config/museum.config';
import { wallMount } from '@/data/placements';

const box = (pos, size) => ({ pos, size });

/**
 * Door frames in world space + part layouts in door-local space
 * (origin on the wall's center plane at floor level, +X along the run,
 * +Z toward the face the leaves ride on, Y up).
 */
export function buildDoorLayout() {
  const { leaf, frame, track, sensor } = DOORS_CONFIG;
  const T = MUSEUM.wallThickness;
  const H = MUSEUM.door.height;

  return MUSEUM.doors.map((d) => {
    const mount = wallMount(d.wall, d.center, d.side, 0, -T / 2);
    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(...mount.position),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, mount.rotation[1], 0)),
      new THREE.Vector3(1, 1, 1)
    );
    const W = d.width;
    const depth = T + frame.casingDepthExtra * 2;
    const leafW = W / 2 + leaf.overlap;
    const leafH = H - 0.015;
    const zLeaf = T / 2 + leaf.gapToWall + leaf.thickness / 2;
    const trackLen = 2 * (W + leafW / 2) + track.overhang;
    const trackY = H + track.height / 2 + 0.012;
    const trackZ = T / 2 + track.depth / 2;

    const c = frame.casing;
    const zc = T / 2 + frame.casingProud / 2;
    const casingH = H + frame.jamb + c;
    const frameParts = [
      box([-(W / 2 + frame.jamb / 2), (H + frame.jamb) / 2, 0], [frame.jamb, H + frame.jamb, depth]),
      box([W / 2 + frame.jamb / 2, (H + frame.jamb) / 2, 0], [frame.jamb, H + frame.jamb, depth]),
      box([0, H + frame.jamb / 2, 0], [W + frame.jamb * 2, frame.jamb, depth]),
      box([0, frame.threshold / 2, 0], [W + frame.jamb * 2, frame.threshold, depth + 0.04]),
      box([0, trackY, trackZ], [trackLen, track.height, track.depth]),
      box([0, trackY, T / 2 + track.depth + sensor.size[2] / 2], sensor.size),
      // Proud dark-metal casings framing the opening on both wall faces.
      ...[-1, 1].flatMap((f) => [
        box([-(W / 2 + frame.jamb + c / 2), casingH / 2, f * zc], [c, casingH, frame.casingProud]),
        box([W / 2 + frame.jamb + c / 2, casingH / 2, f * zc], [c, casingH, frame.casingProud]),
        box([0, H + frame.jamb + c / 2, f * zc], [W + 2 * (frame.jamb + c), c, frame.casingProud]),
      ]),
    ];
    return {
      id: d.id,
      matrix,
      rotY: mount.rotation[1],
      center: new THREE.Vector3(...mount.position),
      normal: new THREE.Vector3(Math.sin(mount.rotation[1]), 0, Math.cos(mount.rotation[1])),
      width: W,
      leafW,
      leafH,
      zLeaf,
      frameParts,
      led: [0, trackY, T / 2 + track.depth + sensor.size[2] + 0.001],
    };
  });
}

/** Leaf-local parts (origin = leaf bottom center). `dir` = +1 right leaf, -1 left leaf. */
export function leafParts(door, dir) {
  const { leaf, track } = DOORS_CONFIG;
  const { leafW: w, leafH: h } = door;
  const rail = leaf.stile * 1.6;
  const y0 = 0.008;
  const handleX = -dir * (w / 2 - 0.11);
  const innerW = w - leaf.stile * 2;
  const [b0, b1] = leaf.band.map((f) => y0 + h * f);
  const glassT = leaf.thickness * 0.4;
  const pane = (from, to) => box([0, (from + to) / 2, 0], [innerW, to - from, glassT]);
  const bracketY = [leaf.handleY - leaf.handleLength * 0.42, leaf.handleY + leaf.handleLength * 0.42];
  return {
    metal: [
      box([-(w / 2 - leaf.stile / 2), y0 + h / 2, 0], [leaf.stile, h, leaf.thickness]),
      box([w / 2 - leaf.stile / 2, y0 + h / 2, 0], [leaf.stile, h, leaf.thickness]),
      box([0, y0 + rail / 2, 0], [w, rail, leaf.thickness]),
      box([0, y0 + h - rail / 2, 0], [w, rail, leaf.thickness]),
      box([-w / 3, y0 + h + track.carriage[1] / 2, 0], track.carriage),
      box([w / 3, y0 + h + track.carriage[1] / 2, 0], track.carriage),
      ...leaf.muntinHeights.map((f) => box([0, y0 + h * f, 0], [innerW, leaf.muntin, leaf.thickness * 0.8])),
    ],
    glass: [pane(y0 + rail, b0), pane(b1, y0 + h - rail)],
    band: [pane(b0, b1)],
    handles: [1, -1].map((s) => box([handleX, leaf.handleY, s * (leaf.thickness / 2 + leaf.handleStandoff)], [1, 1, 1])),
    brackets: [1, -1].flatMap((s) =>
      bracketY.map((y) => box([handleX, y, s * (leaf.thickness / 2 + leaf.handleStandoff / 2)], [0.014, 0.014, leaf.handleStandoff]))
    ),
  };
}

/** Leaf center x along the run for a door at opening `t` (0 closed → 1 open). */
export function leafOffset(door, dir, t) {
  const closed = dir * (door.width / 4);
  const open = dir * (door.width / 4 + door.width / 2 + 0.02);
  return THREE.MathUtils.lerp(closed, open, t);
}
