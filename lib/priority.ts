import { PriorityLevel, SeverityLevel, DamageType } from './types';

interface PriorityParams {
  severityScore: number; // 0 - 10
  damageType: DamageType;
  confidence: number;
  city?: string;
  latitude?: number;
  longitude?: number;
  nearbyReportCount?: number;
}

/**
 * Calculates intelligent priority score and level based on:
 * - AI severity score (45% weight)
 * - Safety impact estimated from damage type (25% weight)
 * - Nearby report density / damage frequency (15% weight)
 * - Estimated traffic importance based on urban/city location (15% weight)
 */
export function calculatePriorityScore(params: PriorityParams): {
  priorityScore: number;
  priority: PriorityLevel;
} {
  const { severityScore, damageType, nearbyReportCount = 1, city = '' } = params;

  // 1. Safety Impact calculation (0-10) based on defect risk profile
  let safetyImpact = 5.0;
  switch (damageType) {
    case 'Pothole':
      safetyImpact = 9.0; // High risk for vehicle suspension, tire blowouts, and accidents
      break;
    case 'Road Edge Damage':
      safetyImpact = 7.5; // Danger for cyclists and edge stability
      break;
    case 'Alligator Crack':
      safetyImpact = 7.0; // Indicates structural sub-base failure
      break;
    case 'Transverse Crack':
      safetyImpact = 6.0;
      break;
    case 'Longitudinal Crack':
      safetyImpact = 5.0;
      break;
    case 'Surface Damage':
      safetyImpact = 4.5;
      break;
    default:
      safetyImpact = 4.0;
  }

  // 2. Damage Frequency factor (0-10) based on report density
  const damageFrequency = Math.min(10, (nearbyReportCount || 1) * 2.5);

  // 3. Traffic Importance factor (0-10) - urban high-density areas get higher priority
  const metroCities = ['chennai', 'bengaluru', 'hyderabad', 'coimbatore', 'madurai'];
  const isMetro = metroCities.some(c => city.toLowerCase().includes(c));
  const trafficImportance = isMetro ? 8.5 : 6.0;

  // Weighted Priority Formula:
  // priorityScore = severityScore * 0.45 + safetyImpact * 0.25 + damageFrequency * 0.15 + trafficImportance * 0.15
  const rawScore =
    severityScore * 0.45 +
    safetyImpact * 0.25 +
    damageFrequency * 0.15 +
    trafficImportance * 0.15;

  const priorityScore = parseFloat(Math.min(10, Math.max(1, rawScore)).toFixed(1));

  let priority: PriorityLevel = 'Low';
  if (priorityScore >= 7.8) {
    priority = 'Critical';
  } else if (priorityScore >= 6.0) {
    priority = 'High';
  } else if (priorityScore >= 3.5) {
    priority = 'Medium';
  } else {
    priority = 'Low';
  }

  return { priorityScore, priority };
}

export function getSeverityLevel(score: number): SeverityLevel {
  if (score >= 8.0) return 'Critical';
  if (score >= 6.0) return 'High';
  if (score >= 3.0) return 'Medium';
  return 'Low';
}
