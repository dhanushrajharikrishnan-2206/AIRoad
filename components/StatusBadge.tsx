import React from 'react';
import { ReportStatus } from '@/lib/types';
import { CheckCircle2, Clock, Wrench, FileSearch, AlertCircle } from 'lucide-react';

interface Props {
  status: ReportStatus | string;
  className?: string;
}

export const StatusBadge: React.FC<Props> = ({ status, className = '' }) => {
  const s = status as ReportStatus;

  const config: Record<ReportStatus, { bg: string; text: string; icon: React.ReactNode }> = {
    Reported: {
      bg: 'bg-slate-800 text-slate-300 border-slate-700',
      text: 'text-slate-300',
      icon: <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />,
    },
    Verified: {
      bg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      text: 'text-cyan-300',
      icon: <FileSearch className="w-3.5 h-3.5 mr-1 text-cyan-400" />,
    },
    Assigned: {
      bg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
      text: 'text-indigo-300',
      icon: <AlertCircle className="w-3.5 h-3.5 mr-1 text-indigo-400" />,
    },
    'In Progress': {
      bg: 'bg-amber-500/15 text-amber-300 border-amber-500/40 animate-pulse',
      text: 'text-amber-300',
      icon: <Wrench className="w-3.5 h-3.5 mr-1 text-amber-400" />,
    },
    Completed: {
      bg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
      text: 'text-emerald-300',
      icon: <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" />,
    },
  };

  const style = config[s] || config.Reported;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${style.bg} ${className}`}
    >
      {style.icon}
      <span>{status}</span>
    </span>
  );
};
