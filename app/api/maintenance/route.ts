import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const tasks = await prisma.maintenanceTask.findMany({
      include: {
        report: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(tasks);
  } catch (error: any) {
    console.error('API /api/maintenance GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch maintenance tasks' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { reportId, assignedTeam, assignedTo, expectedCompletion, notes } = body;

    if (!reportId || !assignedTeam) {
      return NextResponse.json({ error: 'reportId and assignedTeam are required' }, { status: 400 });
    }

    const task = await prisma.maintenanceTask.upsert({
      where: { reportId },
      update: {
        assignedTeam,
        assignedTo,
        expectedCompletion: expectedCompletion ? new Date(expectedCompletion) : undefined,
        notes,
        status: 'Assigned',
      },
      create: {
        reportId,
        assignedTeam,
        assignedTo,
        startDate: new Date(),
        expectedCompletion: expectedCompletion ? new Date(expectedCompletion) : new Date(Date.now() + 48 * 3600 * 1000),
        notes,
        status: 'Assigned',
      },
      include: {
        report: true,
      },
    });

    // Also update report status to "Assigned"
    await prisma.roadReport.update({
      where: { id: reportId },
      data: { status: 'Assigned' },
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error: any) {
    console.error('API /api/maintenance POST error:', error);
    return NextResponse.json({ error: 'Failed to create/update maintenance task' }, { status: 500 });
  }
}
