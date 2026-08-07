'use client';

import React, { useState, useEffect } from 'react';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { Wrench, Calendar, MapPin, UserCheck, CheckCircle2, Clock, Plus } from 'lucide-react';
import Link from 'next/link';

export default function MaintenancePage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = () => {
    setLoading(true);
    fetch('/api/maintenance')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Maintenance Task Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Dispatch municipal engineering crews, track active repairs, and verify completion timelines.
          </p>
        </div>
      </div>

      {/* Task Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl hover:border-cyan-500/40 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs font-bold text-cyan-400">
                  {task.report?.reportNumber || task.reportId}
                </span>
                <StatusBadge status={task.status} />
              </div>

              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base text-white">{task.report?.damageType || 'Road Defect'}</h3>
                {task.report?.priority && (
                  <PriorityBadge priority={task.report.priority} score={task.report.priorityScore} />
                )}
              </div>

              <p className="text-xs text-slate-400 flex items-center">
                <MapPin className="w-3.5 h-3.5 mr-1 text-cyan-400 flex-shrink-0" />
                {task.report?.address}, {task.report?.city}
              </p>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Assigned Team:</span>
                  <span className="font-semibold text-emerald-400">{task.assignedTeam}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Engineer:</span>
                  <span>{task.assignedTo || 'Duty Engineer'}</span>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-400">Expected Done:</span>
                  <span className="text-cyan-300">
                    {task.expectedCompletion
                      ? new Date(task.expectedCompletion).toLocaleDateString()
                      : 'Pending'}
                  </span>
                </div>
              </div>

              {task.notes && (
                <p className="text-xs text-slate-400 italic bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  "{task.notes}"
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <Link
                href={`/dashboard/reports/${task.reportId}`}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center"
              >
                Update Dispatch <Wrench className="w-3.5 h-3.5 ml-1.5 text-cyan-400" />
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
