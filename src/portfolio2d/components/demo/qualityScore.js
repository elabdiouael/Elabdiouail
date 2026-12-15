import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

const q = PORTFOLIO2D_CONFIG.demos.quality;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

/**
 * K-Qualité scoring: SLA, incidents and response time weighted into a 0–100
 * score; below a threshold the contract pays a penalty, above another it
 * earns a bonus (both % of the contract value, capped).
 */
export function scoreContract({ sla, incidents, response, value }) {
  const w = q.weights;
  const parts = {
    sla: w.sla * clamp01((sla - q.sla.min) / (q.sla.max - q.sla.min)),
    incidents: Math.max(0, w.incidents - incidents * q.incidentCost),
    response: w.response * clamp01(1 - (response - q.response.min) / (q.response.max - q.response.min)),
  };
  const score = Math.round(parts.sla + parts.incidents + parts.response);
  const penaltyPct = score < q.penaltyBelow ? Math.min(q.penaltyCap, (q.penaltyBelow - score) * q.penaltyRate) : 0;
  const bonusPct = score > q.bonusAbove ? Math.min(q.bonusCap, (score - q.bonusAbove) * q.bonusRate) : 0;
  const amount = value * 1000 * ((bonusPct - penaltyPct) / 100);
  const verdict = penaltyPct ? 'penalty' : bonusPct ? 'bonus' : 'neutral';
  return { score, parts, penaltyPct, bonusPct, amount, verdict };
}
