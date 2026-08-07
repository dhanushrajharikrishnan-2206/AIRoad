import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Search by UUID id or reportNumber
    const report = await prisma.roadReport.findFirst({
      where: {
        OR: [
          { id: id },
          { reportNumber: id },
          { reportNumber: id.toUpperCase() },
        ],
      },
      include: {
        maintenanceTask: true,
        detections: true,
      },
    });

    if (!report) {
      return NextResponse.json({ error: 'Road report not found' }, { status: 404 });
    }

    return NextResponse.json(report);
  } catch (error: any) {
    console.error(`API /api/reports/${params.id} GET error:`, error);
    return NextResponse.json({ error: 'Failed to fetch report' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await req.json();

    const { status, assignedTeam, assignedTo, expectedCompletion, notes } = body;

    const existing = await prisma.roadReport.findFirst({
      where: {
        OR: [{ id: id }, { reportNumber: id }],
      },
      include: { maintenanceTask: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    // Update RoadReport status if provided
    const updatedReport = await prisma.roadReport.update({
      where: { id: existing.id },
      data: {
        ...(status ? { status } : {}),
      },
      include: {
        maintenanceTask: true,
        detections: true,
      },
    });

    // Handle Maintenance Task creation/update
    if (assignedTeam || notes || status) {
      const taskStatus = status === 'Completed' ? 'Completed' : status === 'In Progress' ? 'In Progress' : status === 'Assigned' ? 'Assigned' : 'Pending';

      if (existing.maintenanceTask) {
        await prisma.maintenanceTask.update({
          where: { id: existing.maintenanceTask.id },
          data: {
            ...(assignedTeam ? { assignedTeam } : {}),
            ...(assignedTo ? { assignedTo } : {}),
            ...(expectedCompletion ? { expectedCompletion: new Date(expectedCompletion) } : {}),
            ...(status === 'Completed' ? { completedDate: new Date() } : {}),
            ...(status === 'In Progress' && !existing.maintenanceTask.startDate ? { startDate: new Date() } : {}),
            status: taskStatus,
            ...(notes ? { notes } : {}),
          },
        });
      } else if (assignedTeam) {
        await prisma.maintenanceTask.create({
          data: {
            reportId: existing.id,
            assignedTeam: assignedTeam || 'City Rapid Pavement Response Team',
            assignedTo: assignedTo || 'Duty Engineer',
            startDate: new Date(),
            expectedCompletion: expectedCompletion ? new Date(expectedCompletion) : new Date(Date.now() + 48 * 3600 * 1000),
            status: taskStatus,
            notes: notes || 'Task initialized by admin dispatch.',
          },
        });
      }
    }

    const finalReport = await prisma.roadReport.findUnique({
      where: { id: existing.id },
      include: {
        maintenanceTask: true,
        detections: true,
      },
    });

    return NextResponse.json(finalReport);
  } catch (error: any) {
    console.error(`API /api/reports/${params.id} PATCH error:`, error);
    return NextResponse.json({ error: 'Failed to update report' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const existing = await prisma.roadReport.findFirst({
      where: { OR: [{ id: id }, { reportNumber: id }] },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    await prisma.roadReport.delete({ where: { id: existing.id } });
    return NextResponse.json({ success: true, message: 'Report deleted successfully' });
  } catch (error: any) {
    console.error(`API /api/reports/${params.id} DELETE error:`, error);
    return NextResponse.json({ error: 'Failed to delete report' }, { status: 500 });
  }
}
