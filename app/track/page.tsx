'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SeverityBadge } from '@/components/SeverityBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { RoadReportItem, ReportStatus } from '@/lib/types';
import { Search, MapPin, Calendar, Clock, CheckCircle2, Wrench, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

const STAGES: Array<{ key: ReportStatus; label: string }> = [
  { key: 'Reported', label: 'Reported' },
  { key: 'Verified', label: 'Verified' },
  { key: 'Assigned', label: 'Assigned' },
  { key: 'In Progress', label: 'In Progress' },
  { key: 'Completed', label: 'Completed' },
];

export default function TrackPage() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('id') || 'RDM-2026-00101';

  const [searchId, setSearchId] = useState(initialId);
  const [report, setReport] = useState<RoadReportItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = (idToSearch: string) => {
    if (!idToSearch.trim()) return;
    setLoading(true);
    setError(null);
    setSearched(true);

    fetch(`/api/reports/${idToSearch.trim()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Report ID not found. Try sample ID: RDM-2026-00101');
        return res.json();
      })
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setReport(null);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (initialId) {
      fetchReport(initialId);
    }
  }, [initialId]);

  const getStageIndex = (status: ReportStatus) => {
    switch (status) {
      case 'Reported':
        return 0;
      case 'Verified':
        return 1;
      case 'Assigned':
        return 2;
      case 'In Progress':
        return 3;
      case 'Completed':
        return 4;
      default:
        return 0;
    }
  };

  const currentStageIndex = report ? getStageIndex(report.status) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10 sm:px-6 space-y-8">
        
        {/* Track Search Box Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Track Road Damage Repair</h1>
          <p className="text-sm text-slate-400">
            Enter your unique Report ID to track real-time inspection, priority rating, and maintenance repair progress.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchReport(searchId);
            }}
            className="pt-4 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="e.g. RDM-2026-00101"
                className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-slate-700/80 rounded-2xl text-slate-100 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 uppercase font-mono tracking-wider placeholder-normal placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm rounded-2xl shadow-lg transition flex items-center justify-center cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Track Report'}
            </button>
          </form>

          {/* Quick Demo IDs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-400">
            <span>Try sample IDs:</span>
            {['RDM-2026-00101', 'RDM-2026-00102', 'RDM-2026-00104'].map((id) => (
              <button
                key={id}
                onClick={() => {
                  setSearchId(id);
                  fetchReport(id);
                }}
                className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-cyan-400 font-mono text-[11px] hover:border-cyan-500 transition cursor-pointer"
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Error States */}
        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-2xl text-center space-y-1">
            <AlertCircle className="w-5 h-5 text-rose-400 mx-auto" />
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {/* Report Status Detail Card */}
        {report && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl">
            
            {/* Top Info Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-6 gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                    {report.reportNumber}
                  </span>
                  <SeverityBadge severity={report.severity} score={report.severityScore} />
                  <PriorityBadge priority={report.priority} score={report.priorityScore} />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">{report.damageType}</h2>
                <p className="text-xs text-slate-400 mt-1 flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-cyan-400" /> {report.address}, {report.city}
                </p>
              </div>

              <div className="text-left sm:text-right space-y-1">
                <span className="text-[11px] text-slate-400 block font-mono">Current Status</span>
                <StatusBadge status={report.status} />
              </div>
            </div>

            {/* Visual 5-Stage Stepper */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                Repair Lifecycle Timeline
              </h3>

              <div className="grid grid-cols-5 gap-2 relative">
                {STAGES.map((stage, idx) => {
                  const isCompleted = idx <= currentStageIndex;
                  const isCurrent = idx === currentStageIndex;

                  return (
                    <div key={stage.key} className="flex flex-col items-center text-center space-y-2">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs transition-all ${
                          isCurrent
                            ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 animate-pulse border-2 border-amber-300'
                            : isCompleted
                            ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                            : 'bg-slate-950 text-slate-500 border border-slate-800'
                        }`}
                      >
                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                      </div>
                      <span
                        className={`text-[11px] font-semibold ${
                          isCurrent ? 'text-amber-400' : isCompleted ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detail Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
              
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Report Metadata</h4>
                <div className="text-xs space-y-2 text-slate-300">
                  <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                    <span className="text-slate-400">Reported On:</span>
                    <span className="font-mono">{new Date(report.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                    <span className="text-slate-400">Road Condition:</span>
                    <span className="font-semibold text-amber-400">{report.roadCondition}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                    <span className="text-slate-400">Affected Area:</span>
                    <span>{report.affectedArea}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Estimated Repair Urgency:</span>
                    <span className="text-cyan-300 font-medium">{report.repairUrgency}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Maintenance Task Dispatch</h4>
                {report.maintenanceTask ? (
                  <div className="text-xs space-y-2 text-slate-300">
                    <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                      <span className="text-slate-400">Assigned Team:</span>
                      <span className="font-semibold text-slate-100">{report.maintenanceTask.assignedTeam}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                      <span className="text-slate-400">Lead Engineer:</span>
                      <span>{report.maintenanceTask.assignedTo || 'Unassigned'}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                      <span className="text-slate-400">Target Completion:</span>
                      <span className="font-mono text-cyan-400">
                        {report.maintenanceTask.expectedCompletion
                          ? new Date(report.maintenanceTask.expectedCompletion).toLocaleDateString()
                          : 'Pending'}
                      </span>
                    </div>
                    {report.maintenanceTask.notes && (
                      <div className="pt-1">
                        <span className="text-[11px] text-slate-400 block mb-0.5">Team Dispatch Notes:</span>
                        <p className="text-[11px] text-slate-300 italic bg-slate-900 p-2 rounded border border-slate-800">
                          "{report.maintenanceTask.notes}"
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-400 text-center">
                    Report is under administrative queue. Maintenance team assignment will be updated shortly.
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
