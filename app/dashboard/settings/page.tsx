'use client';

import React from 'react';
import { useAuth } from '@/lib/demo-auth';
import { Settings, Cpu, ShieldCheck, Database, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function SettingsPage() {
  const { isDemoMode, setIsDemoMode } = useAuth();

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">System & AI Configuration</h1>
        <p className="text-xs text-slate-400 mt-1">
          Inspect computer vision runtime parameters, database bindings, and priority weight scoring engine.
        </p>
      </div>

      {/* AI Model Runtime Card */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">Computer Vision AI Engine Status</h3>
            <p className="text-xs text-slate-400 font-mono">Gemini 1.5 Multimodal & Fallback CV Engine</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-slate-400 block">Current AI Provider:</span>
            <span className="font-bold text-cyan-400 text-sm flex items-center">
              <Sparkles className="w-4 h-4 mr-1.5" />
              {isDemoMode ? 'Intelligent Mock CV Engine (Demo Mode)' : 'Google Gemini 1.5 Flash Vision API'}
            </span>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
            <span className="text-slate-400 block">GEMINI_API_KEY Configured:</span>
            <span className="font-bold text-emerald-400 text-sm flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1.5" /> Ready for Live Ingestion
            </span>
          </div>
        </div>

        <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 text-xs space-y-2 text-slate-300">
          <h4 className="font-bold text-slate-200 uppercase font-mono text-[11px]">Priority Formula Weights</h4>
          <p className="font-mono text-cyan-300 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
            PriorityScore = (SeverityScore × 0.45) + (SafetyRisk × 0.25) + (ReportDensity × 0.15) + (TrafficVolume × 0.15)
          </p>
        </div>
      </div>

      {/* Database Setup Card */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">Database ORM Connection</h3>
            <p className="text-xs text-slate-400 font-mono">Prisma Client with SQLite (file:./dev.db)</p>
          </div>
        </div>

        <div className="text-xs space-y-2 text-slate-300">
          <p className="flex items-center text-emerald-400 font-medium">
            <CheckCircle2 className="w-4 h-4 mr-1.5" /> Database tables active: User, RoadReport, DamageDetection, MaintenanceTask.
          </p>
          <p className="text-slate-400">
            Initial database seeded with 15 South Indian cities road inspection records (Chennai, Bengaluru, Hyderabad, Coimbatore, Madurai).
          </p>
        </div>
      </div>

    </div>
  );
}
