'use client';

import React from 'react';
import { ShieldCheck, Cpu, AlertTriangle, Activity, CheckCircle2 } from 'lucide-react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none group">
      
      {/* Background Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-brand-500 to-indigo-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-1000 animate-pulse-glow" />

      <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl">
        
        {/* Main Road Image */}
        <div className="relative h-[340px] sm:h-[420px] w-full overflow-hidden bg-slate-950">
          <img
            src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1000&auto=format&fit=crop"
            alt="AI Road Inspection Visual"
            className="w-full h-full object-cover object-center opacity-85 filter contrast-110"
          />

          {/* AI Scanline Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-indigo-900/40 pointer-events-none" />
          <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#38bdf8] animate-scan" />

          {/* Simulated AI Computer Vision Bounding Box */}
          <div className="absolute top-[35%] left-[28%] w-[42%] h-[38%] border-2 border-cyan-400 rounded-lg bg-cyan-500/10 shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all">
            
            {/* Corner Markers */}
            <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-300" />
            <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-300" />
            <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-cyan-300" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-300" />

            {/* AI Bounding Box Tag */}
            <div className="absolute -top-7 left-0 bg-cyan-500 text-slate-950 px-2.5 py-0.5 rounded font-mono font-bold text-[11px] flex items-center shadow-lg uppercase tracking-wider">
              <Cpu className="w-3 h-3 mr-1 animate-spin" />
              POTHOLE — 94% CONFIDENCE
            </div>

            {/* Inner Defect Details Overlay */}
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-sm p-1.5 rounded text-[10px] text-cyan-200 font-mono border border-cyan-500/30 flex justify-between items-center">
              <span>AFFECTED: 1.8 m²</span>
              <span className="text-rose-400 font-bold">DEPTH: 12cm</span>
            </div>
          </div>

          {/* Floating Card 1: Severity HIGH */}
          <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-amber-500/40 p-2.5 rounded-xl shadow-xl flex items-center space-x-2.5 animate-bounce-slow">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">AI Assessment</div>
              <div className="text-xs font-bold text-amber-400">Severity: HIGH (8.5/10)</div>
            </div>
          </div>

          {/* Floating Card 2: Priority CRITICAL */}
          <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md border border-rose-500/50 p-2.5 rounded-xl shadow-xl flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center">
              <Activity className="w-4 h-4 text-rose-400 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Dispatch System</div>
              <div className="text-xs font-bold text-rose-400">Priority: CRITICAL</div>
            </div>
          </div>

          {/* Floating Card 3: AI Analysis Complete */}
          <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md border border-emerald-500/40 px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-300">AI Analysis Complete</span>
          </div>

        </div>

        {/* Footer Data Stream Bar */}
        <div className="bg-slate-950 px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>MODEL: Gemini Vision 1.5 Multimodal</span>
          </div>
          <span className="text-cyan-400 font-semibold">LAT: 13.0850° N, LON: 80.2100° E</span>
        </div>

      </div>
    </div>
  );
};
