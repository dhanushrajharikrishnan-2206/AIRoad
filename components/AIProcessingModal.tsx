'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, Loader2, Sparkles, Activity } from 'lucide-react';

interface Props {
  isOpen: boolean;
}

export const AIProcessingModal: React.FC<Props> = ({ isOpen }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Image uploaded to secure AI buffer', delay: 600 },
    { label: 'Image preprocessing & noise filtering', delay: 1200 },
    { label: 'Detecting road damage & bounding box extraction', delay: 2000 },
    { label: 'Assessing severity & calculating risk score', delay: 2800 },
    { label: 'Generating priority & maintenance recommendation', delay: 3500 },
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      return;
    }

    const timers: NodeJS.Timeout[] = [];
    steps.forEach((step, index) => {
      const timer = setTimeout(() => {
        setCurrentStep(index + 1);
      }, step.delay);
      timers.push(timer);
    });

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 text-slate-100 relative overflow-hidden">
        
        {/* Header animation */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 via-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Cpu className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-bold text-white">AI Neural Engine Active</h3>
              <span className="flex items-center text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                <Sparkles className="w-2.5 h-2.5 mr-1" /> Gemini Vision
              </span>
            </div>
            <p className="text-xs text-slate-400">Analyzing road surface pixels & defect topology...</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-mono mb-1.5 text-slate-400">
            <span>Processing Pipeline</span>
            <span className="text-cyan-400 font-bold">
              {Math.min(100, Math.round((currentStep / steps.length) * 100))}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-brand-500 to-indigo-500 transition-all duration-500 rounded-full shadow-[0_0_10px_#38bdf8]"
              style={{ width: `${Math.min(100, Math.round((currentStep / steps.length) * 100))}%` }}
            />
          </div>
        </div>

        {/* Animated Steps Checklist */}
        <div className="space-y-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-xs">
          {steps.map((step, idx) => {
            const isDone = currentStep > idx;
            const isCurrent = currentStep === idx;

            return (
              <div key={idx} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-700 bg-slate-900" />
                  )}
                </div>
                <span
                  className={`${
                    isDone
                      ? 'text-slate-200 font-medium'
                      : isCurrent
                      ? 'text-cyan-300 font-semibold'
                      : 'text-slate-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 text-center text-[11px] font-mono text-slate-400 flex items-center justify-center">
          <Activity className="w-3.5 h-3.5 mr-1 text-cyan-400 animate-pulse" />
          <span>Generating structured inspection response JSON...</span>
        </div>

      </div>
    </div>
  );
};
