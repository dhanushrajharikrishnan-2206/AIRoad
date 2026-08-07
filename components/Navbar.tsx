'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/demo-auth';
import { NotificationsDropdown } from './NotificationsDropdown';
import {
  Shield,
  Activity,
  MapPin,
  FilePlus,
  Search,
  LayoutDashboard,
  Menu,
  X,
  UserCheck,
  Sparkles,
  BarChart2,
  Wrench,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { role, setRole, user, isDemoMode } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/', icon: <Shield className="w-4 h-4 mr-1.5" /> },
    { name: 'Report Damage', href: '/report', icon: <FilePlus className="w-4 h-4 mr-1.5" /> },
    { name: 'Track Report', href: '/track', icon: <Search className="w-4 h-4 mr-1.5" /> },
    { name: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard className="w-4 h-4 mr-1.5" /> },
    { name: 'Road Map', href: '/dashboard/map', icon: <MapPin className="w-4 h-4 mr-1.5" /> },
    { name: 'Analytics', href: '/dashboard/analytics', icon: <BarChart2 className="w-4 h-4 mr-1.5" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-cyan-500 to-indigo-500 flex items-center justify-center shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-bold text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  RoadVision <span className="text-cyan-400 font-extrabold">AI</span>
                </span>
                {isDemoMode && (
                  <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    <Sparkles className="w-2.5 h-2.5 mr-0.5" /> DEMO AI
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">
                Smart Road Damage & Maintenance
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800 text-cyan-400 border border-cyan-500/30 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Role Switcher, Notifications, CTA */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* Demo Role Toggle Pill */}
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

            {/* Primary Action Button */}
            <Link
              href="/report"
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 via-brand-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5"
            >
              <FilePlus className="w-4 h-4 mr-1.5" />
              Report Damage
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <NotificationsDropdown />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800 hover:text-cyan-400"
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">Switch Demo Role:</span>
            <div className="bg-slate-950 p-1 rounded-lg border border-slate-800 flex text-xs">
              <button
                onClick={() => setRole('citizen')}
                className={`px-3 py-1 rounded-md ${role === 'citizen' ? 'bg-brand-600 text-white' : 'text-slate-400'}`}
              >
                Citizen
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`px-3 py-1 rounded-md ${role === 'admin' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
