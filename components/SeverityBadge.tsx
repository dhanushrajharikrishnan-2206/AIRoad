import React from 'react';
import { SeverityLevel } from '@/lib/types';
import { AlertCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

interface Props {
  severity: SeverityLevel | string;
  score?: number;
  className?: string;
}

export const SeverityBadge: React.FC<Props> = ({ severity, score, className = '' }) => {
  const lev = severity as SeverityLevel;

  const styles: Record<SeverityLevel, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
    Low: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      icon: <Info className="w-3.5 h-3.5 mr-1" />,
    },
    Medium: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      icon: <AlertTriangle className="w-3.5 h-3.5 mr-1" />,
    },
    High: {
      bg: 'bg-orange-500/10',
      text: 'text-orange-400',
      border: 'border-orange-500/30',
      icon: <AlertCircle className="w-3.5 h-3.5 mr-1" />,
    },
    Critical: {
      bg: 'bg-rose-500/15',
      text: 'text-rose-400',
      border: 'border-rose-500/40 animate-pulse',
      icon: <ShieldAlert className="w-3.5 h-3.5 mr-1" />,
    },
  };

  const style = styles[lev] || styles.Medium;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border} ${className}`}
    >
      {style.icon}
      <span>{severity}</span>
      {score !== undefined && <span className="ml-1 opacity-85 font-mono">({score.toFixed(1)})</span>}
    </span>
  );
};
