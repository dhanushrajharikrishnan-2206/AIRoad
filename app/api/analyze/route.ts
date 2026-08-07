import { NextRequest, NextResponse } from 'next/server';
import { processRoadDamageAnalysis } from '@/lib/ai-analysis';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { image, address, city, latitude, longitude, description, reporterName, reporterEmail } = body;

    if (!image) {
      return NextResponse.json({ error: 'Image data is required' }, { status: 400 });
    }

    // Process image with Gemini or Mock AI Fallback
    const { analysis, isDemoMode } = await processRoadDamageAnalysis({
      base64Image: image,
      city: city || 'Chennai',
      latitude: latitude ? parseFloat(latitude) : 13.0827,
      longitude: longitude ? parseFloat(longitude) : 80.2707,
    });

    // Generate unique Report Number
    const count = await prisma.roadReport.count();
    const reportNumber = `RDM-2026-${String(count + 101).padStart(5, '0')}`;

    // Save report to Database
    const report = await prisma.roadReport.create({
      data: {
        reportNumber,
        imageUrl: image.startsWith('http') ? image : image, // stores image URL or base64
        description: description || null,
        latitude: latitude ? parseFloat(latitude) : 13.0827,
        longitude: longitude ? parseFloat(longitude) : 80.2707,
        address: address || 'Main Road Junction',
        city: city || 'Chennai',
        damageType: analysis.damageType || 'Pothole',
        confidence: analysis.confidence || 0.9,
        severity: analysis.severity || 'Medium',
        severityScore: analysis.severityScore || 5.0,
        priority: analysis.priority || 'Medium',
        priorityScore: analysis.priorityScore || 5.5,
        roadCondition: analysis.roadCondition || 'Fair',
        affectedArea: analysis.estimatedAffectedArea || '1.5 m²',
        aiExplanation: analysis.explanation || 'Defect detected in carriageway.',
        recommendedAction: analysis.recommendedAction || 'Schedule road surface inspection.',
        repairUrgency: analysis.estimatedRepairUrgency || 'Within 7 days',
        status: 'Reported',
        reporterName: reporterName || 'Anonymous Citizen',
        reporterEmail: reporterEmail || null,
        detections: {
          create: (analysis.detections || []).map(d => ({
            damageType: d.damageType,
            confidence: d.confidence,
            severity: d.severity,
            severityScore: d.severityScore,
            boundingBox: d.boundingBox ? JSON.stringify(d.boundingBox) : null,
          })),
        },
      },
      include: {
        detections: true,
      },
    });

    return NextResponse.json({
      success: true,
      report,
      analysis,
      isDemoMode,
    });
  } catch (error: any) {
    console.error('API /api/analyze error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to process road damage analysis' },
      { status: 500 }
    );
  }
}
