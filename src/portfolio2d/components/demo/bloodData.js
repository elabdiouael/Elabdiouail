import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

const cfg = PORTFOLIO2D_CONFIG.demos.radar;

export const BLOOD_TYPES = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];

/** Red-cell compatibility: which donor types a recipient can receive (ABO + Rh). */
export function canReceive(recipient, donor) {
  const abo = (t) => t.replace(/[+-]/, '');
  const rhOk = recipient.endsWith('+') || donor.endsWith('-');
  const r = abo(recipient);
  const d = abo(donor);
  const aboOk = d === 'O' || r === 'AB' || r === d;
  return aboOk && rhOk;
}

/** Rough share of each type in a donor population (used to draw synthetic donors). */
const SHARE = { 'O+': 0.38, 'A+': 0.3, 'B+': 0.12, 'AB+': 0.04, 'O-': 0.07, 'A-': 0.05, 'B-': 0.03, 'AB-': 0.01 };

const rand = (i) => {
  const x = Math.sin(i * 91.7 + 12.3) * 43758.5453;
  return x - Math.floor(x);
};

/** Deterministic synthetic donors around the hospital: type, distance (km) and bearing. */
export const DONORS = Array.from({ length: cfg.donors }, (_, i) => {
  let pick = rand(i * 3 + 1);
  const type = Object.keys(SHARE).find((k) => (pick -= SHARE[k]) < 0) ?? 'O+';
  return { id: `D-${String(i + 101)}`, type, km: 0.6 + rand(i * 3 + 2) * (cfg.maxKm - 0.6), angle: rand(i * 3 + 3) * Math.PI * 2 };
});
