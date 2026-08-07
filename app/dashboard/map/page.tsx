'use client';

import React, { useState, useEffect } from 'react';
import { MapView } from '@/components/MapView';
import { RoadReportItem } from '@/lib/types';
import { MapPin, RefreshCw, Layers } from 'lucide-react';

export default function DashboardMapPage() {
  const [reports, setReports] = useState<RoadReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = () => {
    setLoading(true);
    fetch('/api/reports')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setReports(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Geospatial Road Damage Map</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time interactive Leaflet map rendering defect pins, priority color highlights, and heat intensity layers.
          </p>
        </div>
        <button
          onClick={fetchReports}
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Map Layers
        </button>
      </div>

      {/* Map Card */}
      <MapView reports={reports} height="680px" zoom={6} />

    </div>
  );
}
