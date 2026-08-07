'use client';

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { NotificationsDropdown } from '@/components/NotificationsDropdown';
import { useAuth } from '@/lib/demo-auth';
import { Search, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { role, setRole, user, isDemoMode } = useAuth();

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex">
      {/* Admin Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Dashboard Top Header */}
        <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-md">
          
          {/* Global Search Bar */}
          <div className="relative w-64 sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search reports, team, location..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:outline-none focus:border-cyan-500 placeholder-slate-400"
            />
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center space-x-3">
            
            {/* Demo AI Indicator */}
            {isDemoMode && (
              <span className="hidden sm:inline-flex items-center px-2 py-1 rounded-md text-[11px] font-mono font-semibold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                <Sparkles className="w-3 h-3 mr-1" /> DEMO AI MODE
              </span>
            )}

            {/* Role Switcher Pill */}
            <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center text-xs">
              <button
                onClick={() => setRole('citizen')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  role === 'citizen'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Citizen
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  role === 'admin'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Admin
              </button>
            </div>

            <NotificationsDropdown />

            {/* User Profile Badge */}
            <div className="flex items-center space-x-2 border-l border-slate-800 pl-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-xl object-cover border border-cyan-500/40"
              />
              <div className="hidden md:block text-left text-xs">
                <p className="font-semibold text-slate-200 leading-tight">{user.name}</p>
                <p className="text-[10px] text-cyan-400 font-mono capitalize">{role} Role</p>
              </div>
            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>

      </div>
    </div>
  );
}
