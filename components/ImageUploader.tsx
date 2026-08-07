'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, RefreshCw, Camera, CheckCircle2 } from 'lucide-react';

interface Props {
  onImageSelected: (base64Image: string) => void;
  selectedImage: string | null;
  onClear: () => void;
}

export const ImageUploader: React.FC<Props> = ({ onImageSelected, selectedImage, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setError(null);
    if (!file.type.match(/image\/(jpeg|jpg|png|webp)/i)) {
      setError('Please upload a valid road image (JPG, JPEG, PNG, or WEBP)');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image size exceeds 10MB limit');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageSelected(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-slate-200 mb-2">
        Upload Road Damage Photo <span className="text-rose-400">*</span>
      </label>

      {selectedImage ? (
        <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 group">
          <div className="h-64 sm:h-80 w-full relative bg-slate-950 flex items-center justify-center">
            <img
              src={selectedImage}
              alt="Road Damage Upload"
              className="h-full w-full object-contain"
            />
            <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 bg-slate-800 text-white rounded-xl font-medium text-xs flex items-center shadow-lg hover:bg-slate-700 transition"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Replace Photo
              </button>
              <button
                type="button"
                onClick={onClear}
                className="px-3 py-2 bg-rose-600/90 text-white rounded-xl font-medium text-xs flex items-center shadow-lg hover:bg-rose-500 transition"
              >
                <X className="w-3.5 h-3.5 mr-1.5" /> Remove
              </button>
            </div>
          </div>
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 mr-1.5" /> Image Ready for AI Inspection
            </span>
            <span className="font-mono text-[11px] text-slate-400">JPG/PNG Encoded</span>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
            isDragging
              ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_25px_rgba(56,189,248,0.2)]'
              : 'border-slate-700 hover:border-cyan-500/50 bg-slate-900/60 hover:bg-slate-900'
          }`}
        >
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-cyan-400 shadow-md">
            <UploadCloud className="w-7 h-7" />
          </div>
          <p className="text-base font-semibold text-slate-200">
            Drag & drop your road photo here, or <span className="text-cyan-400 hover:underline">browse</span>
          </p>
          <p className="text-xs text-slate-400 mt-1.5">
            Supported formats: JPG, JPEG, PNG, WEBP (Max 10MB)
          </p>

          <div className="mt-5 flex items-center justify-center space-x-4 text-xs text-slate-400">
            <span className="flex items-center">
              <ImageIcon className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Clear Surface Detail
            </span>
            <span className="flex items-center">
              <Camera className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Mobile Camera Ready
            </span>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
          }
        }}
      />

      {error && (
        <p className="text-xs text-rose-400 font-medium mt-2 flex items-center">
          <X className="w-3.5 h-3.5 mr-1" /> {error}
        </p>
      )}
    </div>
  );
};
