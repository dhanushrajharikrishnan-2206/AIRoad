import React from 'react';
import Link from 'next/link';
import { Activity, ShieldCheck, Cpu, Code2, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Brand */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-cyan-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white">RoadVision AI</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            An intelligent smart-city infrastructure platform leveraging computer vision and automated priority scoring to identify, assess, and dispatch road repairs.
          </p>
          <div className="flex items-center space-x-2 text-[11px] font-mono text-cyan-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md w-fit">
            <Cpu className="w-3.5 h-3.5" />
            <span>Gemini Vision 1.5 & Neural Fallback</span>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="space-y-2 text-xs">
          <h3 className="text-slate-200 font-semibold text-sm">Quick Links</h3>
          <ul className="space-y-1.5">
            <li><Link href="/" className="hover:text-cyan-400 transition-colors">Home Page</Link></li>
            <li><Link href="/report" className="hover:text-cyan-400 transition-colors">Report Road Defect</Link></li>
            <li><Link href="/track" className="hover:text-cyan-400 transition-colors">Track Repair Status</Link></li>
            <li><Link href="/dashboard" className="hover:text-cyan-400 transition-colors">Admin Dashboard</Link></li>
          </ul>
        </div>

        {/* Col 3: System Workflows */}
        <div className="space-y-2 text-xs">
          <h3 className="text-slate-200 font-semibold text-sm">Supported Defects</h3>
          <ul className="space-y-1.5 text-slate-400">
            <li>Potholes & Cavities</li>
            <li>Alligator & Fatigue Cracking</li>
            <li>Longitudinal & Joint Cracks</li>
            <li>Road Edge Failure & Collapse</li>
            <li>Surface Rutting & Stripping</li>
          </ul>
        </div>

        {/* Col 4: Project Info */}
        <div className="space-y-2 text-xs">
          <h3 className="text-slate-200 font-semibold text-sm">Project Details</h3>
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
            <div className="flex items-center space-x-1.5 text-cyan-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Smart City Final Year Project</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Built with Next.js 14, TypeScript, Tailwind CSS, Leaflet, Recharts & Prisma ORM.
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 AI-Powered Road Damage Detection & Smart Maintenance System.</p>
        <div className="flex items-center space-x-4 mt-2 sm:mt-0">
          <span className="flex items-center text-slate-400">
            <Code2 className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Full-Stack Enterprise Architecture
          </span>
        </div>
      </div>
    </footer>
  );
};
