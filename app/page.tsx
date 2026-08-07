'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroIllustration } from '@/components/HeroIllustration';
import {
  FilePlus,
  LayoutDashboard,
  Cpu,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  TrendingUp,
  Activity,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';

export default function LandingPage() {
  const steps = [
    {
      num: '01',
      title: 'Capture or Upload Image',
      desc: 'Take a photo of the damaged road surface using a phone camera or upload a saved image.',
      icon: FilePlus,
    },
    {
      num: '02',
      title: 'AI Detects Damage',
      desc: 'Gemini Multimodal Computer Vision identifies defect boundaries, confidence score, and damage class.',
      icon: Cpu,
    },
    {
      num: '03',
      title: 'Assess Severity',
      desc: 'Calculates a 0-10 severity score (Low, Medium, High, Critical) based on structural depth and risk.',
      icon: AlertCircle,
    },
    {
      num: '04',
      title: 'Prioritize Repairs',
      desc: 'Smart weighting algorithm factors traffic density, safety risk, and defect frequency for auto-dispatch.',
      icon: Zap,
    },
    {
      num: '05',
      title: 'Track Maintenance',
      desc: 'Citizens and municipal engineers monitor status updates from verification to completion.',
      icon: Clock,
    },
  ];

  const damageTypes = [
    {
      name: 'Potholes',
      desc: 'Bowl-shaped cavities caused by water intrusion and heavy axle impact.',
      severity: 'Critical',
      color: 'from-rose-500/20 to-rose-950/40 border-rose-500/30 text-rose-300',
    },
    {
      name: 'Alligator Cracks',
      desc: 'Interconnected fatigue cracks resembling reptile skin, indicating sub-base failure.',
      severity: 'High',
      color: 'from-amber-500/20 to-amber-950/40 border-amber-500/30 text-amber-300',
    },
    {
      name: 'Longitudinal Cracks',
      desc: 'Linear cracks parallel to carriageway centerline along joint seams.',
      severity: 'Medium',
      color: 'from-indigo-500/20 to-indigo-950/40 border-indigo-500/30 text-indigo-300',
    },
    {
      name: 'Transverse Cracks',
      desc: 'Perpendicular cracks caused by temperature thermal contraction.',
      severity: 'Medium',
      color: 'from-blue-500/20 to-blue-950/40 border-blue-500/30 text-blue-300',
    },
    {
      name: 'Surface Damage',
      desc: 'Aggregate raveling, surface stripping, and bitumen wear.',
      severity: 'Low',
      color: 'from-emerald-500/20 to-emerald-950/40 border-emerald-500/30 text-emerald-300',
    },
    {
      name: 'Road Edge Damage',
      desc: 'Shoulder breakdown and carriageway edge crumbling.',
      severity: 'High',
      color: 'from-orange-500/20 to-orange-950/40 border-orange-500/30 text-orange-300',
    },
  ];

  const keyFeatures = [
    { title: 'AI-Powered Image Analysis', desc: 'Instant vision model detection with Gemini multimodal capabilities.', icon: Cpu },
    { title: 'Automatic Severity Detection', desc: 'Multi-parameter scoring from 0.0 to 10.0 with visual risk badges.', icon: Activity },
    { title: 'Smart Repair Prioritization', desc: 'Algorithmic queue ranking combining safety impact and traffic volume.', icon: Zap },
    { title: 'GPS / Location Support', desc: 'Precision latitude/longitude tagging with click-to-pin mapping.', icon: MapPin },
    { title: 'Interactive Road Damage Map', desc: 'Leaflet GIS map featuring priority color coding and heatmap layers.', icon: Layers },
    { title: 'Real-Time Maintenance Tracking', desc: 'Public tracking by unique Report ID with 5-stage progress timeline.', icon: Clock },
    { title: 'Analytics Dashboard', desc: 'Comprehensive administrative charts powered by Recharts.', icon: TrendingUp },
    { title: 'Citizen Reporting Portal', desc: 'Frictionless public interface for reporting road defects in seconds.', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-indigo-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold shadow-lg shadow-cyan-950">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Next-Gen Smart City Infrastructure AI</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
                AI-Powered <br />
                <span className="bg-gradient-to-r from-cyan-400 via-brand-400 to-indigo-400 bg-clip-text text-transparent">
                  Road Damage Detection
                </span>
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-300 tracking-wide">
                Detect. Prioritize. Repair. Build Safer Roads.
              </h2>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                An intelligent road maintenance platform that uses AI-powered image analysis to detect road damage, assess severity, prioritize repairs, and help authorities maintain safer and smarter roads.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/report"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-cyan-500 via-brand-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition transform hover:-translate-y-0.5"
                >
                  <FilePlus className="w-5 h-5 mr-2" />
                  Report Road Damage
                </Link>

                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-2xl font-bold text-base text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition shadow-lg"
                >
                  <LayoutDashboard className="w-5 h-5 mr-2 text-cyan-400" />
                  Explore Dashboard
                </Link>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 text-left max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-xl font-extrabold text-white font-mono">94%</div>
                  <div className="text-xs text-slate-400">Detection Accuracy</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-white font-mono">&lt; 3.0 s</div>
                  <div className="text-xs text-slate-400">AI Analysis Speed</div>
                </div>
                <div>
                  <div className="text-xl font-extrabold text-white font-mono">100%</div>
                  <div className="text-xs text-slate-400">Automated Dispatch</div>
                </div>
              </div>

            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5">
              <HeroIllustration />
            </div>

          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 bg-slate-900/80 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 text-center hover:border-cyan-500/40 transition">
              <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono mb-1">1,250+</div>
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Reports Analyzed</div>
            </div>
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 text-center hover:border-emerald-500/40 transition">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono mb-1">94%</div>
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Detection Accuracy</div>
            </div>
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 text-center hover:border-amber-500/40 transition">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono mb-1">320+</div>
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Repairs Completed</div>
            </div>
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 text-center hover:border-indigo-500/40 transition">
              <div className="text-3xl sm:text-4xl font-extrabold text-indigo-400 font-mono mb-1">78%</div>
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Faster Prioritization</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2 font-mono">
            System Workflow
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">How It Works</h3>
          <p className="text-slate-400 text-sm mt-3">
            From citizen image upload to municipal dispatch and completion tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-xl transition group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 border border-cyan-500/30 px-2.5 py-1 rounded-lg">
                      STEP {step.num}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Supported Damage Types Section */}
      <section className="py-20 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2 font-mono">
              Defect Taxonomy
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Supported Damage Types</h3>
            <p className="text-slate-400 text-sm mt-3">
              Trained computer vision classification for all primary asphalt and concrete defects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {damageTypes.map((dt) => (
              <div
                key={dt.name}
                className={`p-6 rounded-2xl bg-gradient-to-br border ${dt.color} backdrop-blur-sm hover:scale-[1.02] transition`}
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg font-bold text-white">{dt.name}</h4>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700">
                    Typical: {dt.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{dt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2 font-mono">
            Platform Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Key Features</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyFeatures.map((kf) => {
            const Icon = kf.icon;
            return (
              <div
                key={kf.title}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">{kf.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{kf.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to Action CTA */}
      <section className="py-16 bg-gradient-to-r from-brand-950 via-slate-900 to-indigo-950 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Inspect and Upgrade Road Safety?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm">
            Experience our Gemini AI vision analysis system in action or explore municipal repair task management.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/report"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 transition"
            >
              Submit Road Report Now
            </Link>
            <Link
              href="/track"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
            >
              Track Existing Report
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
