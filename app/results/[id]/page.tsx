'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SeverityBadge } from '@/components/SeverityBadge';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { RoadReportItem } from '@/lib/types';
import Link from 'next/link';
import {
  Cpu,
  CheckCircle2,
  MapPin,
  Clock,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Search,
  ExternalLink,
  Sparkles,
  Zap,
} from 'lucide-react';

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [report, setReport] = useState<RoadReportItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/reports/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Report not found');
        return res.json();
      })
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-3">
            <Cpu className="w-10 h-10 text-cyan-400 animate-spin mx-auto" />
            <p className="text-sm font-mono text-slate-400">Loading AI Analysis Results...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
        <Navbar />
        <div className="flex-1 max-w-xl mx-auto px-4 flex items-center justify-center">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center space-y-4">
            <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto" />
            <h2 className="text-xl font-bold text-white">Report Not Found</h2>
            <p className="text-xs text-slate-400">{error || 'The requested analysis result could not be located.'}</p>
            <Link
              href="/report"
              className="inline-flex items-center px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
            >
              Upload New Image
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                {report.reportNumber}
              </span>
              <StatusBadge status={report.status} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Damage Detection Report</h1>
            <p className="text-xs text-slate-400 mt-1 flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1 text-cyan-400" /> {report.address}, {report.city} • Tagged on {new Date(report.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href={`/track?id=${report.reportNumber}`}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 flex items-center transition"
            >
              <Search className="w-4 h-4 mr-1.5 text-cyan-400" /> Track Report
            </Link>
            <Link
              href="/report"
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Report Another Defect
            </Link>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Image Preview with simulated AI overlay */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
              <div className="h-80 sm:h-[400px] w-full relative bg-slate-950">
                <img
                  src={report.imageUrl}
                  alt={report.damageType}
                  className="w-full h-full object-cover"
                />
                
                {/* AI Overlay Bounding Box */}
                <div className="absolute top-[25%] left-[20%] w-[55%] h-[50%] border-2 border-cyan-400 rounded-xl bg-cyan-500/10 shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                  <div className="absolute -top-7 left-0 bg-cyan-500 text-slate-950 px-2.5 py-0.5 rounded font-mono font-bold text-xs uppercase flex items-center">
                    <Sparkles className="w-3 h-3 mr-1" />
                    {report.damageType.toUpperCase()} — {Math.round(report.confidence * 100)}% CONFIDENCE
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">Geospatial: {report.latitude.toFixed(4)}°N, {report.longitude.toFixed(4)}°E</span>
                <span className="text-cyan-400 font-medium flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Computer Vision Validated
                </span>
              </div>
            </div>

            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl">
                <div className="text-xs text-slate-400 mb-1">Severity Rating</div>
                <div className="flex items-center space-x-2">
                  <SeverityBadge severity={report.severity} score={report.severityScore} />
                </div>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl">
                <div className="text-xs text-slate-400 mb-1">Calculated Priority</div>
                <div className="flex items-center space-x-2">
                  <PriorityBadge priority={report.priority} score={report.priorityScore} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Metrics & Recommendations */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* AI Technical Metrics Card */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 shadow-xl">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">AI Detection Breakdown</h3>
                    <p className="text-xs text-slate-400 font-mono">Gemini Vision 1.5 Multimodal Analysis</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                  Damage Detected
                </span>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Damage Type</span>
                  <span className="font-bold text-sm text-slate-100">{report.damageType}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-0.5">AI Confidence</span>
                  <span className="font-bold text-sm text-cyan-400 font-mono">
                    {(report.confidence * 100).toFixed(1)}%
                  </span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Road Condition</span>
                  <span className="font-bold text-sm text-amber-400">{report.roadCondition}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Severity Score</span>
                  <span className="font-bold text-sm text-rose-400 font-mono">{report.severityScore.toFixed(1)} / 10</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Affected Area</span>
                  <span className="font-bold text-sm text-slate-200">{report.affectedArea}</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                  <span className="text-[11px] text-slate-400 block mb-0.5">Repair Urgency</span>
                  <span className="font-bold text-xs text-cyan-300">{report.repairUrgency}</span>
                </div>
              </div>

              {/* AI Explanation Box */}
              <div className="space-y-2 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center">
                  <FileText className="w-4 h-4 mr-1.5 text-cyan-400" /> Gemini Visual Explanation
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">{report.aiExplanation}</p>
              </div>

              {/* Recommended Action */}
              <div className="space-y-2 bg-cyan-950/30 p-4 rounded-2xl border border-cyan-500/30">
                <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center">
                  <Zap className="w-4 h-4 mr-1.5 text-cyan-400" /> Recommended Action
                </h4>
                <p className="text-xs text-cyan-100 leading-relaxed">{report.recommendedAction}</p>
              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
