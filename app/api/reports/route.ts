import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search');
    const damageType = searchParams.get('damageType');
    const severity = searchParams.get('severity');
    const priority = searchParams.get('priority');
    const status = searchParams.get('status');

    const whereClause: any = {};

    if (damageType && damageType !== 'All') {
      whereClause.damageType = damageType;
    }
    if (severity && severity !== 'All') {
      whereClause.severity = severity;
    }
    if (priority && priority !== 'All') {
      whereClause.priority = priority;
    }
    if (status && status !== 'All') {
      whereClause.status = status;
    }

    if (search) {
      whereClause.OR = [
        { reportNumber: { contains: search } },
        { address: { contains: search } },
        { city: { contains: search } },
        { damageType: { contains: search } },
        { status: { contains: search } },
        { reporterName: { contains: search } },
      ];
    }

    const reports = await prisma.roadReport.findMany({
      where: whereClause,
      include: {
        maintenanceTask: true,
        detections: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(reports);
  } catch (error: any) {
    console.error('API /api/reports GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const count = await prisma.roadReport.count();
    const reportNumber = `RDM-2026-${String(count + 101).padStart(5, '0')}`;

    const report = await prisma.roadReport.create({
      data: {
        reportNumber,
        imageUrl: body.imageUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800',
        description: body.description || null,
        latitude: body.latitude ? parseFloat(body.latitude) : 13.0827,
        longitude: body.longitude ? parseFloat(body.longitude) : 80.2707,
        address: body.address || 'Unknown Location',
        city: body.city || 'Chennai',
        damageType: body.damageType || 'Pothole',
        confidence: body.confidence ? parseFloat(body.confidence) : 0.9,
        severity: body.severity || 'Medium',
        severityScore: body.severityScore ? parseFloat(body.severityScore) : 5.0,
        priority: body.priority || 'Medium',
        priorityScore: body.priorityScore ? parseFloat(body.priorityScore) : 5.5,
        roadCondition: body.roadCondition || 'Fair',
        affectedArea: body.affectedArea || '1.5 m²',
        aiExplanation: body.aiExplanation || 'Manual report submission.',
        recommendedAction: body.recommendedAction || 'Inspect road condition.',
        repairUrgency: body.repairUrgency || 'Within 7 days',
        status: body.status || 'Reported',
        reporterName: body.reporterName || 'Citizen',
        reporterEmail: body.reporterEmail || null,
      },
    });

    return NextResponse.json(report, { status: 201 });
  } catch (error: any) {
    console.error('API /api/reports POST error:', error);
    return NextResponse.json({ error: 'Failed to create report' }, { status: 500 });
  }
}
