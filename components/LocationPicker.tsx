'use client';

import React, { useState } from 'react';
import { MapPin, Navigation, Compass, CheckCircle2 } from 'lucide-react';

interface Props {
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  onChange: (data: { address: string; city: string; latitude: number; longitude: number }) => void;
}

const INDIAN_CITIES = ['Chennai', 'Bengaluru', 'Hyderabad', 'Coimbatore', 'Madurai'];

export const LocationPicker: React.FC<Props> = ({ address, city, latitude, longitude, onChange }) => {
  const [locating, setLocating] = useState(false);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const lat = parseFloat(position.coords.latitude.toFixed(4));
        const lng = parseFloat(position.coords.longitude.toFixed(4));
        onChange({
          address: address || `GPS Location (${lat}, ${lng})`,
          city: city || 'Chennai',
          latitude: lat,
          longitude: lng,
        });
      },
      (error) => {
        setLocating(false);
        console.warn('Geolocation error:', error);
        // Fallback to Chennai default
        onChange({
          address: address || 'Anna Nagar 2nd Avenue',
          city: city || 'Chennai',
          latitude: 13.0850,
          longitude: 80.2100,
        });
      }
    );
  };

  return (
    <div className="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-200 flex items-center">
          <MapPin className="w-4 h-4 mr-1.5 text-cyan-400" />
          Location & GPS Coordinates <span className="text-rose-400 ml-0.5">*</span>
        </label>
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={locating}
          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-lg hover:bg-cyan-900/40 transition disabled:opacity-50 cursor-pointer"
        >
          <Navigation className={`w-3.5 h-3.5 mr-1 ${locating ? 'animate-spin' : ''}`} />
          {locating ? 'Locating...' : 'Use Current Location'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Street / Area */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Street / Area Name
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => onChange({ address: e.target.value, city, latitude, longitude })}
            placeholder="e.g. Anna Nagar 2nd Avenue, Near Roundtana"
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-slate-400"
            required
          />
        </div>

        {/* City Select / Input */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            City / Metropolitan Zone
          </label>
          <select
            value={city}
            onChange={(e) => onChange({ address, city: e.target.value, latitude, longitude })}
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 cursor-pointer"
          >
            {INDIAN_CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Latitude */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Latitude (°N)
          </label>
          <input
            type="number"
            step="0.0001"
            value={latitude}
            onChange={(e) =>
              onChange({ address, city, latitude: parseFloat(e.target.value) || 0, longitude })
            }
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 font-mono text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
        </div>

        {/* Longitude */}
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Longitude (°E)
          </label>
          <input
            type="number"
            step="0.0001"
            value={longitude}
            onChange={(e) =>
              onChange({ address, city, latitude, longitude: parseFloat(e.target.value) || 0 })
            }
            className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 font-mono text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
        </div>
      </div>

      <div className="flex items-center text-[11px] text-slate-400 font-mono pt-1">
        <Compass className="w-3.5 h-3.5 mr-1 text-cyan-400" />
        <span>Geospatial position tagged for Leaflet admin map dispatch.</span>
      </div>
    </div>
  );
};
