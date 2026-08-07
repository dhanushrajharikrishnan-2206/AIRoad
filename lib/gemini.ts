import { AIAnalysisOutput } from './types';

const SYSTEM_PROMPT = `You are an expert road infrastructure inspection assistant powered by computer vision.
Analyze the provided road image for visible road surface defects.
Identify potholes, longitudinal cracks, transverse cracks, alligator cracks, surface damage, road edge failures, and other visible defects.
Do not invent damage that cannot be visually supported.

Return ONLY a valid JSON object matching this exact structure:
{
  "damageDetected": true,
  "damageType": "Pothole",
  "confidence": 0.94,
  "severity": "High",
  "severityScore": 8.5,
  "estimatedAffectedArea": "1.8 m²",
  "roadCondition": "Poor",
  "priority": "Critical",
  "priorityScore": 8.8,
  "recommendedAction": "Immediate pothole repair and road surface inspection",
  "explanation": "A large pothole is visible in the driving lane and poses a direct safety risk for vehicles.",
  "estimatedRepairUrgency": "Within 24-48 hours",
  "detections": [
    {
      "damageType": "Pothole",
      "confidence": 0.94,
      "severity": "High",
      "severityScore": 8.5,
      "boundingBox": { "x": 25, "y": 35, "width": 45, "height": 30 }
    }
  ]
}

If no road damage is visible in the image, return:
{
  "damageDetected": false,
  "damageType": "Other",
  "confidence": 0.98,
  "severity": "Low",
  "severityScore": 0.5,
  "estimatedAffectedArea": "0 m²",
  "roadCondition": "Good",
  "priority": "Low",
  "priorityScore": 1.0,
  "recommendedAction": "No immediate repair required",
  "explanation": "No significant road damage is visible in the provided image.",
  "estimatedRepairUrgency": "Routine maintenance check in 6 months",
  "detections": []
}`;

export async function analyzeImageWithGemini(
  base64Image: string,
  mimeType: string = 'image/jpeg'
): Promise<AIAnalysisOutput> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  // Remove base64 data URL prefix if present
  const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, '');

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: SYSTEM_PROMPT },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: cleanBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            response_mime_type: 'application/json',
            temperature: 0.2,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API call failed (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error('Invalid or empty response from Gemini API');
    }

    const parsed: AIAnalysisOutput = JSON.parse(rawText);
    return parsed;
  } catch (error) {
    console.error('Error in analyzeImageWithGemini:', error);
    throw error;
  }
}
