'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ImageUploader } from '@/components/ImageUploader';
import { LocationPicker } from '@/components/LocationPicker';
import { AIProcessingModal } from '@/components/AIProcessingModal';
import { FilePlus, Cpu, AlertCircle, Sparkles, Send } from 'lucide-react';

export default function ReportPage() {
  const router = useRouter();

  const [image, setImage] = useState<string | null>(null);
  const [address, setAddress] = useState('2nd Avenue, Anna Nagar');
  const [city, setCity] = useState('Chennai');
  const [latitude, setLatitude] = useState(13.0850);
  const [longitude, setLongitude] = useState(80.2100);
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('Rohan Sharma');
  const [reporterEmail, setReporterEmail] = useState('rohan.s@smartroads.gov');

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setErrorMsg('Please upload a photo of the road damage to analyze');
      return;
    }
    setErrorMsg(null);
    setIsProcessing(true);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image,
          address,
          city,
          latitude,
          longitude,
          description,
          reporterName,
          reporterEmail,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI analysis failed');
      }

      // Wait a moment for visual modal step completion
      setTimeout(() => {
        setIsProcessing(false);
        router.push(`/results/${data.report.id}`);
      }, 1000);
    } catch (err: any) {
      setIsProcessing(false);
      setErrorMsg(err.message || 'An error occurred during AI analysis');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100">
      <Navbar />

      <AIProcessingModal isOpen={isProcessing} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10 sm:px-6">
        
        {/* Header */}
        <div className="mb-8 space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Multimodal Vision Inspection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Report Road Damage</h1>
          <p className="text-sm text-slate-400">
            Upload a photo of damaged road surface. Gemini AI will analyze damage type, severity, affected area, and prioritize municipal dispatch.
          </p>
        </div>

        {/* Report Form */}
        <form onSubmit={handleSubmit} className="space-y-8 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl">
          
          {/* Step 1: Image Upload */}
          <div>
            <ImageUploader
              selectedImage={image}
              onImageSelected={(img) => {
                setImage(img);
                setErrorMsg(null);
              }}
              onClear={() => setImage(null)}
            />
          </div>

          {/* Step 2: Location Picker */}
          <div>
            <LocationPicker
              address={address}
              city={city}
              latitude={latitude}
              longitude={longitude}
              onChange={(loc) => {
                setAddress(loc.address);
                setCity(loc.city);
                setLatitude(loc.latitude);
                setLongitude(loc.longitude);
              }}
            />
          </div>

          {/* Step 3: Additional Metadata */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-slate-200">Additional Information (Optional)</h3>
            
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Description / Context
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Deep pothole near school zone causing traffic slowdown and safety risk for two-wheelers."
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 placeholder-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Reporter Name</label>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Contact Email</label>
                <input
                  type="email"
                  value={reporterEmail}
                  onChange={(e) => setReporterEmail(e.target.value)}
                  placeholder="e.g. rohan@example.com"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center">
              <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Submit CTA */}
          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-base text-slate-950 bg-gradient-to-r from-cyan-400 via-brand-300 to-indigo-400 hover:brightness-110 shadow-xl shadow-cyan-500/20 transition cursor-pointer disabled:opacity-50"
            >
              <Cpu className="w-5 h-5 mr-2" />
              Analyze Road Damage with AI
            </button>
          </div>

        </form>

      </main>

      <Footer />
    </div>
  );
}
