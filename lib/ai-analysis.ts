import { analyzeImageWithGemini } from './gemini';
import { calculatePriorityScore } from './priority';
import { AIAnalysisOutput, DamageType, SeverityLevel } from './types';

interface AnalyzeOptions {
  base64Image: string;
  mimeType?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
}

const MOCK_DAMAGE_TEMPLATES: Array<{
  damageType: DamageType;
  confidence: number;
  severity: SeverityLevel;
  severityScore: number;
  estimatedAffectedArea: string;
  roadCondition: string;
  recommendedAction: string;
  explanation: string;
  estimatedRepairUrgency: string;
  boundingBox: { x: number; y: number; width: number; height: number };
}> = [
  {
    damageType: 'Pothole',
    confidence: 0.94,
    severity: 'High',
    severityScore: 8.7,
    estimatedAffectedArea: '1.8 m²',
    roadCondition: 'Poor',
    recommendedAction: 'Immediate pothole patching, cold-mix asphalt application, and safety barrier installation.',
    explanation: 'A deep, severe pothole was detected in the primary driving lane. The cavity exceeds 10cm depth, posing severe risk of wheel rim deformation and vehicular control loss.',
    estimatedRepairUrgency: 'Within 24-48 hours',
    boundingBox: { x: 30, y: 40, width: 40, height: 30 },
  },
  {
    damageType: 'Alligator Crack',
    confidence: 0.91,
    severity: 'Critical',
    severityScore: 9.2,
    estimatedAffectedArea: '4.5 m²',
    roadCondition: 'Hazardous',
    recommendedAction: 'Full depth asphalt reclamation, sub-grade stabilization, and surface repaving.',
    explanation: 'Extensive interconnected alligator cracking pattern detected indicating structural base layer failure under heavy axle load. Base water intrusion is deteriorating sub-grade stability.',
    estimatedRepairUrgency: 'Immediate (Within 24 hours)',
    boundingBox: { x: 20, y: 25, width: 60, height: 50 },
  },
  {
    damageType: 'Longitudinal Crack',
    confidence: 0.88,
    severity: 'Medium',
    severityScore: 5.6,
    estimatedAffectedArea: '2.2 m²',
    roadCondition: 'Fair',
    recommendedAction: 'High-pressure air cleaning followed by hot rubberized asphalt crack sealant injection.',
    explanation: 'Linear longitudinal crack along pavement joint detected. Early intervention recommended to prevent water percolation and winter freeze-thaw spalling.',
    estimatedRepairUrgency: 'Within 7-14 days',
    boundingBox: { x: 45, y: 15, width: 15, height: 70 },
  },
  {
    damageType: 'Road Edge Damage',
    confidence: 0.89,
    severity: 'High',
    severityScore: 7.9,
    estimatedAffectedArea: '3.1 m²',
    roadCondition: 'Poor',
    recommendedAction: 'Shoulder restoration, edge compaction, and asphalt wedge installation.',
    explanation: 'Substantial asphalt shoulder drop-off and edge cracking observed. Lack of lateral support is eroding carriageway integrity and causing dangerous edge drop.',
    estimatedRepairUrgency: 'Within 3-5 days',
    boundingBox: { x: 70, y: 30, width: 25, height: 55 },
  },
  {
    damageType: 'Transverse Crack',
    confidence: 0.86,
    severity: 'Medium',
    severityScore: 4.8,
    estimatedAffectedArea: '1.4 m²',
    roadCondition: 'Fair',
    recommendedAction: 'Crack routed cleaning and elastomer polymer sealant application.',
    explanation: 'Perpendicular thermal contraction transverse crack across carriageway width detected. Surface sealed preventively to preserve sub-base dryness.',
    estimatedRepairUrgency: 'Within 10-20 days',
    boundingBox: { x: 15, y: 50, width: 70, height: 15 },
  },
  {
    damageType: 'Surface Damage',
    confidence: 0.85,
    severity: 'Low',
    severityScore: 2.8,
    estimatedAffectedArea: '0.9 m²',
    roadCondition: 'Fair',
    recommendedAction: 'Micro-surfacing seal coat application during scheduled maintenance.',
    explanation: 'Minor surface raveling and aggregate loss detected. Structural capacity is intact, cosmetic seal coat recommended.',
    estimatedRepairUrgency: 'Routine scheduled maintenance (30 days)',
    boundingBox: { x: 35, y: 35, width: 30, height: 30 },
  },
];

export async function processRoadDamageAnalysis(options: AnalyzeOptions): Promise<{
  analysis: AIAnalysisOutput;
  isDemoMode: boolean;
}> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey.trim().length > 5) {
    try {
      const realResult = await analyzeImageWithGemini(options.base64Image, options.mimeType);
      
      // Enhance priority calculation using multi-factor engine
      const priorityInfo = calculatePriorityScore({
        severityScore: realResult.severityScore || 5.0,
        damageType: realResult.damageType || 'Pothole',
        confidence: realResult.confidence || 0.9,
        city: options.city,
        latitude: options.latitude,
        longitude: options.longitude,
      });

      realResult.priority = priorityInfo.priority;
      realResult.priorityScore = priorityInfo.priorityScore;

      return {
        analysis: realResult,
        isDemoMode: false,
      };
    } catch (err) {
      console.warn('Gemini API call failed, falling back to Intelligent Mock CV engine:', err);
    }
  }

  // Fallback: Intelligent Computer Vision Mock Engine
  const sample = getMockCVResult(options);

  const priorityInfo = calculatePriorityScore({
    severityScore: sample.severityScore,
    damageType: sample.damageType,
    confidence: sample.confidence,
    city: options.city,
    latitude: options.latitude,
    longitude: options.longitude,
  });

  const analysis: AIAnalysisOutput = {
    damageDetected: true,
    damageType: sample.damageType,
    confidence: sample.confidence,
    severity: sample.severity,
    severityScore: sample.severityScore,
    estimatedAffectedArea: sample.estimatedAffectedArea,
    roadCondition: sample.roadCondition,
    priority: priorityInfo.priority,
    priorityScore: priorityInfo.priorityScore,
    recommendedAction: sample.recommendedAction,
    explanation: sample.explanation,
    estimatedRepairUrgency: sample.estimatedRepairUrgency,
    detections: [
      {
        damageType: sample.damageType,
        confidence: sample.confidence,
        severity: sample.severity,
        severityScore: sample.severityScore,
        boundingBox: sample.boundingBox,
      },
    ],
  };

  return {
    analysis,
    isDemoMode: true,
  };
}

function getMockCVResult(options: AnalyzeOptions) {
  // Hash base64 length to deterministically pick a template so same image gives consistent results
  const str = options.base64Image || 'default';
  let hash = 0;
  for (let i = 0; i < Math.min(str.length, 500); i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % MOCK_DAMAGE_TEMPLATES.length;
  return MOCK_DAMAGE_TEMPLATES[index];
}
