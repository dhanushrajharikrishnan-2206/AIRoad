'use client';

import React from 'react';
import { useAuth } from '@/lib/demo-auth';
import { Users, Shield, UserCheck, CheckCircle2 } from 'lucide-react';

export default function UsersPage() {
  const { role, setRole, user } = useAuth();

  const demoAccounts = [
    {
      name: 'Dr. Aris Thorne',
      email: 'admin@smartroads.gov',
      role: 'admin',
      title: 'Chief Road Infrastructure Engineer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    },
    {
      name: 'Rohan Sharma',
      email: 'rohan.s@smartroads.gov',
      role: 'citizen',
      title: 'Active Citizen Reporter',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">User & Role Management</h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage system administrators, municipal dispatchers, and citizen reporting accounts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {demoAccounts.map((acc) => {
          const isCurrent = role === acc.role;
          return (
            <div
              key={acc.email}
              className={`p-6 rounded-3xl bg-slate-900 border transition shadow-xl space-y-4 ${
                isCurrent ? 'border-cyan-500/60 ring-2 ring-cyan-500/20' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center space-x-4">
                <img
                  src={acc.avatar}
                  alt={acc.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-500/40"
                />
                <div>
                  <h3 className="font-bold text-base text-white">{acc.name}</h3>
                  <p className="text-xs text-slate-400">{acc.title}</p>
                  <p className="text-[11px] text-cyan-400 font-mono mt-0.5">{acc.email}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-950 text-slate-300 border border-slate-800 uppercase font-mono">
                  Role: {acc.role}
                </span>

                <button
                  onClick={() => setRole(acc.role as any)}
                  className={`px-4 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                    isCurrent
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  {isCurrent ? 'Active Demo Account' : `Switch to ${acc.role}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
