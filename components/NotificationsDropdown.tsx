'use client';

import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle2, ShieldAlert, Wrench, X } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'critical' | 'assigned' | 'completed' | 'info';
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Critical Pothole Detected',
    message: 'Anna Nagar 2nd Ave report RDM-2026-00101 flagged Critical priority by Gemini AI.',
    time: '5 mins ago',
    type: 'critical',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Repair Task Assigned',
    message: 'Task for RDM-2026-00102 assigned to BBMP East Zone Pavement Division.',
    time: '25 mins ago',
    type: 'assigned',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Repair Completed',
    message: 'Road damage RDM-2026-00104 marked as completed by Coimbatore Corp Unit 2.',
    time: '2 hours ago',
    type: 'completed',
    unread: false,
  },
  {
    id: 'n4',
    title: 'Daily AI Batch Analysis',
    message: '12 new road damage reports ingested and processed with 95.8% avg confidence.',
    time: '4 hours ago',
    type: 'info',
    unread: false,
  },
];

export const NotificationsDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition-colors focus:outline-none"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl z-40 overflow-hidden text-slate-100">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-sm">Notifications</span>
                {unreadCount > 0 && (
                  <span className="bg-cyan-500/20 text-cyan-300 text-xs px-2 py-0.5 rounded-full font-mono">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-xs text-cyan-400 hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
              {notifications.map(n => (
                <div
                  key={n.id}
                  className={`p-3.5 hover:bg-slate-800/50 transition-colors flex items-start space-x-3 ${
                    n.unread ? 'bg-cyan-950/20' : ''
                  }`}
                >
                  <div className="mt-0.5 flex-shrink-0">
                    {n.type === 'critical' && <ShieldAlert className="w-5 h-5 text-rose-400" />}
                    {n.type === 'assigned' && <Wrench className="w-5 h-5 text-amber-400" />}
                    {n.type === 'completed' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                    {n.type === 'info' && <AlertTriangle className="w-5 h-5 text-cyan-400" />}
                  </div>
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-slate-200">{n.title}</span>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{n.message}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2 text-center bg-slate-800/50 border-t border-slate-700/80">
              <span className="text-[11px] text-slate-400">Live AI Priority Dispatch Feed</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
