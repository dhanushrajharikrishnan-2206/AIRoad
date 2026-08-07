'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { SeverityBadge } from '@/components/SeverityBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { RoadReportItem, ReportStatus } from '@/lib/types';
import { Search, Filter, Trash2, ExternalLink, RefreshCw, UserCheck, Wrench } from 'lucide-react';

export default function ReportsManagementPage() {
  const [reports, setReports] = useState<RoadReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [damageType, setDamageType] = useState('All');
  const [severity, setSeverity] = useState('All');
  const [priority, setPriority] = useState('All');
  const [status, setStatus] = useState('All');

  const fetchReports = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (damageType !== 'All') params.set('damageType', damageType);
    if (severity !== 'All') params.set('severity', severity);
    if (priority !== 'All') params.set('priority', priority);
    if (status !== 'All') params.set('status', status);

    fetch(`/api/reports?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setReports(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading reports:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchReports();
  }, [damageType, severity, priority, status]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this road report?')) return;
    try {
      const res = await fetch(`/api/reports/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setReports(reports.filter((r) => r.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete report:', err);
    }
  };

  const handleStatusChange = async (id: string, newStatus: ReportStatus) => {
    try {
      const res = await fetch(`/api/reports/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchReports();
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Road Report Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Search, filter, assign maintenance crews, and manage full defect lifecycle.
          </p>
        </div>
        <button
          onClick={fetchReports}
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Feed
        </button>
      </div>

      {/* Filter Control Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-lg">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span>Advanced Filter Console</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          
          {/* Search Input */}
          <div className="relative md:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchReports()}
              placeholder="Search ID, Location..."
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500 placeholder-slate-400"
            />
          </div>

          {/* Damage Type Filter */}
          <div>
            <select
              value={damageType}
              onChange={(e) => setDamageType(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="All">Damage: All Types</option>
              <option value="Pothole">Pothole</option>
              <option value="Longitudinal Crack">Longitudinal Crack</option>
              <option value="Transverse Crack">Transverse Crack</option>
              <option value="Alligator Crack">Alligator Crack</option>
              <option value="Surface Damage">Surface Damage</option>
              <option value="Road Edge Damage">Road Edge Damage</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="All">Severity: All Levels</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="All">Priority: All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="All">Status: All Statuses</option>
              <option value="Reported">Reported</option>
              <option value="Verified">Verified</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
              <tr>
                <th className="p-3.5">Report ID</th>
                <th className="p-3.5">Photo</th>
                <th className="p-3.5">Damage Type</th>
                <th className="p-3.5">Severity</th>
                <th className="p-3.5">AI Conf.</th>
                <th className="p-3.5">Priority</th>
                <th className="p-3.5">Location</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Assigned Team</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-slate-200">
              {reports.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-8 text-center text-slate-400">
                    No road reports matching current filter criteria.
                  </td>
                </tr>
              ) : (
                reports.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-800/50 transition">
                    
                    <td className="p-3.5 font-mono text-cyan-400 font-bold">{r.reportNumber}</td>
                    
                    <td className="p-3.5">
                      <img
                        src={r.imageUrl}
                        alt={r.damageType}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-700"
                      />
                    </td>

                    <td className="p-3.5 font-bold">{r.damageType}</td>

                    <td className="p-3.5">
                      <SeverityBadge severity={r.severity} score={r.severityScore} />
                    </td>

                    <td className="p-3.5 font-mono text-cyan-400 font-bold">
                      {(r.confidence * 100).toFixed(0)}%
                    </td>

                    <td className="p-3.5">
                      <PriorityBadge priority={r.priority} score={r.priorityScore} />
                    </td>

                    <td className="p-3.5 truncate max-w-[160px]">
                      <div>{r.address}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{r.city}</div>
                    </td>

                    <td className="p-3.5 font-mono text-slate-400">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-3.5">
                      <select
                        value={r.status}
                        onChange={(e) => handleStatusChange(r.id, e.target.value as ReportStatus)}
                        className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                      >
                        <option value="Reported">Reported</option>
                        <option value="Verified">Verified</option>
                        <option value="Assigned">Assigned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    <td className="p-3.5 text-xs text-slate-300">
                      {r.maintenanceTask?.assignedTeam ? (
                        <span className="text-emerald-400 font-semibold">{r.maintenanceTask.assignedTeam}</span>
                      ) : (
                        <span className="text-slate-500 italic">Unassigned</span>
                      )}
                    </td>

                    <td className="p-3.5 text-right space-x-2">
                      <Link
                        href={`/dashboard/reports/${r.id}`}
                        className="p-1.5 inline-flex rounded bg-slate-800 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition"
                        title="View Report Details"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>

                      <button
                        onClick={() => handleDelete(r.id)}
                        className="p-1.5 inline-flex rounded bg-slate-800 text-slate-300 hover:text-rose-400 hover:bg-slate-700 transition cursor-pointer"
                        title="Delete Report"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
