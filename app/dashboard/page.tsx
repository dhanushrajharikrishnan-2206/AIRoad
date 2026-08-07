'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { SeverityBadge } from '@/components/SeverityBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { MapView } from '@/components/MapView';
import { RoadReportItem } from '@/lib/types';
import {
  FileText,
  ShieldAlert,
  Clock,
  CheckCircle2,
  Cpu,
  TrendingUp,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  BarChart2,
  Wrench,
} from 'lucide-react';

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({
    totalReports: 1250,
    criticalIssues: 84,
    pendingRepairs: 210,
    completedRepairs: 956,
    avgConfidence: 93.8,
    avgResolutionTimeDays: 3.2,
  });

  const [reports, setReports] = useState<RoadReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch stats and reports
    Promise.all([
      fetch('/api/stats').then((r) => r.json()),
      fetch('/api/reports').then((r) => r.json()),
    ])
      .then(([statsData, reportsData]) => {
        if (statsData.stats) setStats(statsData.stats);
        if (Array.isArray(reportsData)) setReports(reportsData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching dashboard data:', err);
        setLoading(false);
      });
  }, []);

  const statCards = [
    {
      title: 'Total Reports',
      value: stats.totalReports.toLocaleString(),
      change: '+14% this month',
      icon: FileText,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/30',
    },
    {
      title: 'Critical Issues',
      value: stats.criticalIssues,
      change: 'Requires urgent dispatch',
      icon: ShieldAlert,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/30',
    },
    {
      title: 'Pending Repairs',
      value: stats.pendingRepairs,
      change: 'Active in queue',
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/30',
    },
    {
      title: 'Completed Repairs',
      value: stats.completedRepairs.toLocaleString(),
      change: 'Resolved & verified',
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/30',
    },
    {
      title: 'Avg AI Confidence',
      value: `${stats.avgConfidence}%`,
      change: 'Gemini 1.5 Multimodal',
      icon: Cpu,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10 border-indigo-500/30',
    },
    {
      title: 'Avg Resolution Time',
      value: `${stats.avgResolutionTimeDays} days`,
      change: '78% faster response',
      icon: TrendingUp,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/30',
    },
  ];

  return (
    <div className="space-y-8">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">System Overview</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time administrative telemetry, computer vision detections, and maintenance metrics.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/dashboard/map"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 flex items-center transition"
          >
            <MapPin className="w-3.5 h-3.5 mr-1.5 text-cyan-400" /> Full Screen GIS Map
          </Link>
          <Link
            href="/dashboard/analytics"
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition flex items-center"
          >
            <BarChart2 className="w-3.5 h-3.5 mr-1.5" /> AI Analytics
          </Link>
        </div>
      </div>

      {/* KPI Statistic Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((sc) => {
          const Icon = sc.icon;
          return (
            <div
              key={sc.title}
              className={`p-4 rounded-2xl bg-slate-900 border ${sc.bg} hover:scale-[1.02] transition shadow-lg space-y-2`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-400">{sc.title}</span>
                <Icon className={`w-4 h-4 ${sc.color}`} />
              </div>
              <div className={`text-2xl font-extrabold font-mono ${sc.color}`}>{sc.value}</div>
              <p className="text-[10px] text-slate-400 truncate">{sc.change}</p>
            </div>
          );
        })}
      </div>

      {/* Map & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Cols: Interactive Map Preview */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 flex items-center">
              <MapPin className="w-4 h-4 mr-1.5 text-cyan-400" /> Live Road Defect Hotspots
            </h2>
            <Link
              href="/dashboard/map"
              className="text-xs text-cyan-400 hover:underline flex items-center font-mono"
            >
              Expand Map <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </Link>
          </div>
          <MapView reports={reports} height="420px" zoom={6} />
        </div>

        {/* Right 5 Cols: Priority Dispatch Queue */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 flex items-center">
              <ShieldAlert className="w-4 h-4 mr-1.5 text-rose-400" /> High Priority Inspection Queue
            </h2>
            <Link
              href="/dashboard/reports"
              className="text-xs text-cyan-400 hover:underline font-mono"
            >
              View All
            </Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 divide-y divide-slate-800/80 max-h-[420px] overflow-y-auto">
            {reports
              .filter((r) => r.priority === 'Critical' || r.priority === 'High')
              .slice(0, 5)
              .map((r) => (
                <div key={r.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between space-x-3">
                  <div className="flex items-start space-x-3">
                    <img
                      src={r.imageUrl}
                      alt={r.damageType}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-700 flex-shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-xs text-white">{r.damageType}</span>
                        <PriorityBadge priority={r.priority} score={r.priorityScore} />
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{r.address}, {r.city}</p>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
                        <span>{r.reportNumber}</span>
                        <span>•</span>
                        <span>{r.repairUrgency}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/reports/${r.id}`}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
          </div>
        </div>

      </div>

      {/* Recent Reports Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Recent Road Damage Reports</h2>
            <p className="text-xs text-slate-400">Latest citizen and automated inspection submissions.</p>
          </div>
          <Link
            href="/dashboard/reports"
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-400 border border-slate-700 flex items-center"
          >
            Manage Reports <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 uppercase font-mono border-b border-slate-800">
              <tr>
                <th className="p-3">Report ID</th>
                <th className="p-3">Defect Image</th>
                <th className="p-3">Damage Type</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Location</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {reports.slice(0, 6).map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/40 transition">
                  <td className="p-3 font-mono text-cyan-400 font-bold">{r.reportNumber}</td>
                  <td className="p-3">
                    <img
                      src={r.imageUrl}
                      alt={r.damageType}
                      className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                    />
                  </td>
                  <td className="p-3 font-bold">{r.damageType}</td>
                  <td className="p-3">
                    <SeverityBadge severity={r.severity} score={r.severityScore} />
                  </td>
                  <td className="p-3">
                    <PriorityBadge priority={r.priority} score={r.priorityScore} />
                  </td>
                  <td className="p-3 truncate max-w-[180px]">{r.address}, {r.city}</td>
                  <td className="p-3">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      href={`/dashboard/reports/${r.id}`}
                      className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-900/50 transition font-semibold"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
