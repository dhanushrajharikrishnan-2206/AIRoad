'use client';

import React, { useState, useEffect } from 'react';
import { RoadReportItem, PriorityLevel } from '@/lib/types';
import { PriorityBadge } from './PriorityBadge';
import { SeverityBadge } from './SeverityBadge';
import { StatusBadge } from './StatusBadge';
import Link from 'next/link';
import { MapPin, Filter, Layers, ExternalLink, Activity } from 'lucide-react';

interface Props {
  reports: RoadReportItem[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onSelectReport?: (report: RoadReportItem) => void;
}

export const MapView: React.FC<Props> = ({
  reports,
  center = [13.0827, 80.2707], // Default Chennai center
  zoom = 7,
  height = '500px',
  onSelectReport,
}) => {
  const [isClient, setIsClient] = useState(false);
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [selectedReport, setSelectedReport] = useState<RoadReportItem | null>(null);
  const [isHeatmap, setIsHeatmap] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredReports = reports.filter(r => {
    if (selectedPriority !== 'All' && r.priority !== selectedPriority) return false;
    return true;
  });

  if (!isClient) {
    return (
      <div
        style={{ height }}
        className="w-full bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center text-slate-400 font-mono text-xs"
      >
        Loading Geospatial Leaflet Engine...
      </div>
    );
  }

  // Import React Leaflet dynamically on client
  const { MapContainer, TileLayer, Marker, Popup, Circle } = require('react-leaflet');
  const L = require('leaflet');

  // Priority Color Pin Icons
  const createCustomIcon = (priority: PriorityLevel) => {
    let color = '#ef4444'; // Critical - Rose
    if (priority === 'High') color = '#f97316'; // Orange
    if (priority === 'Medium') color = '#6366f1'; // Indigo
    if (priority === 'Low') color = '#10b981'; // Emerald

    const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="32" height="32" stroke="#0f172a" stroke-width="1.5">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>`;

    return L.divIcon({
      className: 'custom-leaflet-pin',
      html: svgIcon,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -30],
    });
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
      
      {/* Map Control Toolbar */}
      <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs z-10 relative">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-slate-200">Interactive GIS Map</span>
            <span className="ml-2 text-slate-400 font-mono">({filteredReports.length} Reports Tagged)</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Heatmap Toggle */}
          <button
            onClick={() => setIsHeatmap(!isHeatmap)}
            className={`px-3 py-1.5 rounded-lg border font-medium flex items-center transition ${
              isHeatmap
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            {isHeatmap ? 'Heatmap Active' : 'Enable Heatmap'}
          </button>

          {/* Priority Filter */}
          <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
            {['All', 'Critical', 'High', 'Medium', 'Low'].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPriority(p)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedPriority === p
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div style={{ height }} className="w-full relative z-0">
        <MapContainer
          center={center}
          zoom={zoom}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          {/* Dark CartoDB tile layer for sleek dark smart-city theme */}
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {filteredReports.map((report) => (
            <React.Fragment key={report.id}>
              <Marker
                position={[report.latitude, report.longitude]}
                icon={createCustomIcon(report.priority as PriorityLevel)}
                eventHandlers={{
                  click: () => {
                    setSelectedReport(report);
                    if (onSelectReport) onSelectReport(report);
                  },
                }}
              >
                <Popup className="custom-leaflet-popup">
                  <div className="w-64 p-1 text-slate-900">
                    <div className="relative h-28 w-full rounded-lg overflow-hidden mb-2 bg-slate-900">
                      <img
                        src={report.imageUrl}
                        alt={report.damageType}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-1.5 left-1.5">
                        <PriorityBadge priority={report.priority} score={report.priorityScore} />
                      </div>
                    </div>

                    <div className="font-bold text-sm text-slate-900 flex justify-between items-center">
                      <span>{report.damageType}</span>
                      <span className="font-mono text-xs text-slate-500">{report.reportNumber}</span>
                    </div>

                    <p className="text-xs text-slate-600 mt-1 line-clamp-1">{report.address}, {report.city}</p>

                    <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between">
                      <StatusBadge status={report.status} />
                      <Link
                        href={`/dashboard/reports/${report.id}`}
                        className="text-xs font-bold text-cyan-600 hover:text-cyan-800 flex items-center"
                      >
                        Details <ExternalLink className="w-3 h-3 ml-1" />
                      </Link>
                    </div>
                  </div>
                </Popup>
              </Marker>

              {/* Heatmap overlay circles */}
              {isHeatmap && (
                <Circle
                  center={[report.latitude, report.longitude]}
                  radius={report.priority === 'Critical' ? 1200 : report.priority === 'High' ? 800 : 500}
                  pathOptions={{
                    color: report.priority === 'Critical' ? '#ef4444' : report.priority === 'High' ? '#f97316' : '#6366f1',
                    fillColor: report.priority === 'Critical' ? '#ef4444' : report.priority === 'High' ? '#f97316' : '#6366f1',
                    fillOpacity: 0.35,
                    stroke: false,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </MapContainer>
      </div>

    </div>
  );
};
