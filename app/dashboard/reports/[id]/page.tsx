'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { SeverityBadge } from '@/components/SeverityBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { RoadReportItem, ReportStatus } from '@/lib/types';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Wrench,
  UserCheck,
  Calendar,
  AlertTriangle,
  Cpu,
  Save,
  Trash2,
} from 'lucide-react';

const WORKFLOW_STEPS: ReportStatus[] = ['Reported', 'Verified', 'Assigned', 'In Progress', 'Completed'];

export default function AdminReportDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [report, setReport] = useState<RoadReportItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Maintenance Task Form
  const [assignedTeam, setAssignedTeam] = useState('Chennai Metro Road Zone 3 Emergency Crew');
  const [assignedTo, setAssignedTo] = useState('Engineer R. Rajesh');
  const [notes, setNotes] = useState('');
  const [savingTask, setSavingTask] = useState(false);

  const fetchReportDetails = () => {
    if (!id) return;
    fetch(`/api/reports/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setReport(data);
        if (data.maintenanceTask) {
          setAssignedTeam(data.maintenanceTask.assignedTeam || '');
          setAssignedTo(data.maintenanceTask.assignedTo || '');
          setNotes(data.maintenanceTask.notes || '');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchReportDetails();
  }, [id]);

  const updateStatus = async (newStatus: ReportStatus) => {
    if (!report) return;
    try {
      const res = await fetch(`/api/reports/${report.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchReportDetails();
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleSaveMaintenanceTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!report) return;
    setSavingTask(true);

    try {
      const res = await fetch(`/api/reports/${report.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'Assigned',
          assignedTeam,
          assignedTo,
          notes,
        }),
      });
      if (res.ok) {
        fetchReportDetails();
      }
      setSavingTask(false);
    } catch (err) {
      console.error('Error saving task:', err);
      setSavingTask(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Cpu className="w-8 h-8 text-cyan-400 animate-spin" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-8 text-center text-slate-400 space-y-4">
        <AlertTriangle className="w-10 h-10 text-rose-400 mx-auto" />
        <p>Report not found.</p>
        <Link href="/dashboard/reports" className="text-xs text-cyan-400 underline">
          Back to Reports
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Back & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard/reports"
            className="inline-flex items-center text-xs text-slate-400 hover:text-cyan-400 mb-2 transition"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Report Management
          </Link>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Report {report.reportNumber}
            </h1>
            <StatusBadge status={report.status} />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <SeverityBadge severity={report.severity} score={report.severityScore} />
          <PriorityBadge priority={report.priority} score={report.priorityScore} />
        </div>
      </div>

      {/* Interactive Workflow Buttons */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
          Administrative Status Transition Workflow
        </h3>
        
        <div className="flex flex-wrap items-center gap-3">
          {WORKFLOW_STEPS.map((step) => {
            const isCurrent = report.status === step;
            return (
              <button
                key={step}
                onClick={() => updateStatus(step)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center cursor-pointer ${
                  isCurrent
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 ring-2 ring-cyan-300'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-100 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {isCurrent && <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />}
                {step}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Image & AI Detections */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl">
            <div className="h-80 w-full relative bg-slate-950">
              <img
                src={report.imageUrl}
                alt={report.damageType}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 bg-slate-900 border-t border-slate-800 text-xs text-slate-400 flex justify-between">
              <span>Location: {report.address}, {report.city}</span>
              <span className="font-mono text-cyan-400">{report.latitude}°N, {report.longitude}°E</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center">
              <Cpu className="w-4 h-4 mr-2 text-cyan-400" /> Gemini Vision AI Detection Metadata
            </h3>
            
            <div className="text-xs space-y-2 text-slate-300">
              <p><strong>Damage Category:</strong> {report.damageType}</p>
              <p><strong>Confidence Rating:</strong> {(report.confidence * 100).toFixed(1)}%</p>
              <p><strong>Affected Surface Area:</strong> {report.affectedArea}</p>
              <p><strong>Repair Urgency:</strong> {report.repairUrgency}</p>
              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-400 font-semibold block mb-1">AI Explanation:</span>
                <p className="text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {report.aiExplanation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Maintenance Task Assignment */}
        <div className="lg:col-span-6 space-y-6">
          <form
            onSubmit={handleSaveMaintenanceTask}
            className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 shadow-xl"
          >
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Maintenance Team Dispatch</h3>
                <p className="text-xs text-slate-400">Assign municipal engineering crew & target completion.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Assigned Repair Team</label>
                <input
                  type="text"
                  value={assignedTeam}
                  onChange={(e) => setAssignedTeam(e.target.value)}
                  placeholder="e.g. Chennai Metro Road Zone 3 Emergency Crew"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Lead Engineer / Supervisor</label>
                <input
                  type="text"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="e.g. Engineer R. Rajesh"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Dispatch & Repair Notes</label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Traffic safety cones placed. Asphalt milling machine dispatched for night shift repair."
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingTask}
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition flex items-center justify-center cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4 mr-2" />
              {savingTask ? 'Updating Dispatch...' : 'Assign Team & Dispatch Task'}
            </button>
          </form>

          {/* Reporter & Contact Card */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
              Reporter Metadata
            </h4>
            <div className="text-xs space-y-1.5 text-slate-300">
              <p><strong>Reporter:</strong> {report.reporterName || 'Anonymous Citizen'}</p>
              <p><strong>Contact Email:</strong> {report.reporterEmail || 'N/A'}</p>
              <p><strong>Submission Date:</strong> {new Date(report.createdAt).toLocaleString()}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
