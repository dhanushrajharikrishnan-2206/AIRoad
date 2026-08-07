import React from 'react';
import { PriorityLevel } from '@/lib/types';

interface Props {
  priority: PriorityLevel | string;
  score?: number;
  className?: string;
}

export const PriorityBadge: React.FC<Props> = ({ priority, score, className = '' }) => {
  const p = priority as PriorityLevel;

  const styles: Record<PriorityLevel, { bg: string; text: string; dot: string }> = {
    Low: { bg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30', text: 'text-emerald-300', dot: 'bg-emerald-400' },
    Medium: { bg: 'bg-amber-500/10 text-amber-300 border-amber-500/30', text: 'text-amber-300', dot: 'bg-amber-400' },
    High: { bg: 'bg-orange-500/15 text-orange-300 border-orange-500/40', text: 'text-orange-300', dot: 'bg-orange-400' },
    Critical: { bg: 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-sm shadow-rose-900/40', text: 'text-rose-300', dot: 'bg-rose-500 animate-ping' },
  };

  const style = styles[p] || styles.Medium;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${style.bg} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${style.dot}`} />
      <span>{priority} Priority</span>
      {score !== undefined && (
        <span className="ml-1.5 font-mono text-[10px] opacity-80 font-bold bg-white/10 px-1 py-0.5 rounded">
          {score.toFixed(1)}
        </span>
      )}
    </span>
  );
};
