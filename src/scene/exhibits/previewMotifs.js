/**
 * Animated line-art of the project previews, one motif per subject. Drawn by the
 * screen shader, so a "playing" preview costs no canvas redraws or texture uploads.
 * `motif` in museumContent.js picks one; unknown names fall back to the first.
 */
export const MOTIFS = ['quality', 'ledger', 'radar', 'voice', 'vision', 'routes'];

export const motifIndex = (name) => Math.max(0, MOTIFS.indexOf(name));

/** float previewMotif(int kind, vec2 p, float t): 0..1 ink; p is centered, ±1 tall. */
export const MOTIF_GLSL = /* glsl */ `
float mHash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
mat2 mRot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float mLine(float d, float w) { return smoothstep(w + fwidth(d) * 1.5, w, abs(d)); }
float mBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float mSegment(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, e = b - a; return length(q - e * clamp(dot(q, e) / dot(e, e), 0.0, 1.0)); }

/* Control chart: a measured curve between its two limits; what strays outside is ringed. */
float motifQuality(vec2 p, float t) {
  float ink = (mLine(p.y - 0.42, 0.004) + mLine(p.y + 0.42, 0.004)) * step(0.5, fract(p.x * 9.0)) * 0.7 + mLine(p.y, 0.002) * 0.35;
  const float STEP = 0.19;
  float at = p.x + t * 0.09;
  float first = floor(at / STEP);
  for (int i = -1; i < 3; i++) {
    float n = first + float(i);
    vec2 a = vec2(n * STEP - t * 0.09, (mHash(n) - 0.5) * 1.1);
    vec2 b = vec2((n + 1.0) * STEP - t * 0.09, (mHash(n + 1.0) - 0.5) * 1.1);
    ink = max(ink, mLine(mSegment(p, a, b), 0.004) * 0.7);
    float d = length(p - a);
    ink = max(ink, smoothstep(0.026, 0.016, d));
    ink = max(ink, mLine(d - 0.055, 0.005) * step(0.42, abs(a.y)));
  }
  return ink * smoothstep(1.7, 1.2, abs(p.x));
}
/* Billing ledger: rows of figures streaming past a reconciliation line. */
float motifLedger(vec2 p, float t) {
  float y = p.y * 9.0 + t * 0.7;
  float row = floor(y);
  float bar = step(abs(fract(y) - 0.5), 0.22);
  float ink = 0.0;
  for (int i = 0; i < 3; i++) {
    float x0 = -0.75 + float(i) * 0.55;
    float w = 0.12 + 0.34 * mHash(row + float(i) * 17.0);
    ink += bar * step(x0, p.x) * step(p.x, x0 + w) * (0.25 + 0.5 * mHash(row * 3.1 + float(i)));
  }
  return ink * smoothstep(1.0, 0.5, abs(p.y)) + mLine(p.y - 0.1, 0.004);
}
/* Donor radar: rings, sweep and answering blips. */
float motifRadar(vec2 p, float t) {
  float r = length(p);
  float a = atan(p.y, p.x);
  float ink = mLine(mod(r, 0.25) - 0.125, 0.003) * 0.5 * step(r, 0.9);
  float sweep = fract((a + t * 0.8) / 6.28318);
  ink += pow(sweep, 7.0) * 0.55 * step(r, 0.88);
  for (int i = 0; i < 6; i++) {
    float n = float(i) + 1.0;
    float ba = mHash(n) * 6.28318, br = 0.2 + 0.6 * mHash(n + 9.0);
    float lit = pow(fract((ba + t * 0.8) / 6.28318), 3.0);
    ink += smoothstep(0.035, 0.015, length(p - br * vec2(cos(ba), sin(ba)))) * lit * 1.4;
  }
  return ink;
}
/* Voiceprint: mirrored level bars of a speaking voice. */
float motifVoice(vec2 p, float t) {
  float x = p.x * 16.0;
  float i = floor(x);
  float level = 0.08 + 0.55 * exp(-i * i * 0.012) * (0.5 + 0.5 * sin(t * 3.1 + i * 0.9)) * (0.4 + 0.6 * mHash(i + floor(t * 5.0) * 0.13));
  return step(abs(fract(x) - 0.5), 0.26) * smoothstep(level + 0.01, level - 0.01, abs(p.y)) * step(abs(p.x), 0.95) * 0.8;
}
/* Machine vision: a scan line and the detections it leaves behind. */
float motifVision(vec2 p, float t) {
  float ink = 0.0;
  float scan = fract(t * 0.18) * 2.0 - 1.0;
  ink += mLine(p.x - scan, 0.004) * step(abs(p.y), 0.8);
  for (int i = 0; i < 4; i++) {
    float n = float(i) + 3.0;
    vec2 c = vec2(mHash(n) * 1.4 - 0.7, mHash(n + 5.0) * 1.1 - 0.55);
    vec2 b = vec2(0.13 + 0.1 * mHash(n + 2.0), 0.2 + 0.12 * mHash(n + 7.0));
    float seen = smoothstep(0.0, 0.08, scan - c.x) * smoothstep(1.3, 0.6, scan - c.x);
    vec2 q = abs(p - c);
    float corner = step(b.x * 0.55, q.x) * step(b.y * 0.55, q.y);
    ink += mLine(mBox(p - c, b), 0.006) * mix(0.2, 1.0, corner) * seen;
  }
  return ink;
}
/* Travel routes: arcs between cities with a traveller on each. */
float motifRoutes(vec2 p, float t) {
  float ink = 0.0;
  for (int i = 0; i < 5; i++) {
    float n = float(i) + 2.0;
    vec2 a = vec2(mHash(n) * 1.6 - 0.8, mHash(n + 4.0) * 1.0 - 0.6);
    vec2 b = vec2(mHash(n + 8.0) * 1.6 - 0.8, mHash(n + 12.0) * 1.0 - 0.6);
    vec2 m = (a + b) * 0.5 + vec2(0.0, 0.45 * length(a - b));
    float d = 1e3;
    vec2 prev = a;
    for (int k = 1; k <= 8; k++) {
      float s = float(k) / 8.0;
      vec2 q = mix(mix(a, m, s), mix(m, b, s), s);
      d = min(d, mSegment(p, prev, q));
      prev = q;
    }
    float s = fract(t * 0.12 + mHash(n + 1.0));
    vec2 now = mix(mix(a, m, s), mix(m, b, s), s);
    ink += smoothstep(0.008, 0.003, d) * 0.45 + smoothstep(0.03, 0.012, length(p - now)) + smoothstep(0.022, 0.012, length(p - a)) + smoothstep(0.022, 0.012, length(p - b));
  }
  return ink;
}
float previewMotif(int kind, vec2 p, float t) {
  if (kind == 1) return motifLedger(p, t);
  if (kind == 2) return motifRadar(p, t);
  if (kind == 3) return motifVoice(p, t);
  if (kind == 4) return motifVision(p, t);
  if (kind == 5) return motifRoutes(p, t);
  return motifQuality(p, t);
}`;
