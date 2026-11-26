import React from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export default function ZoomControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div className="absolute bottom-16 sm:bottom-6 right-16 flex flex-col gap-0 shadow-lg rounded-lg overflow-hidden z-20">
      <button
        onClick={onZoomIn}
        className="w-10 h-10 bg-white hover:bg-gray-50 flex items-center justify-center border-b border-gray-200 transition-colors"
        title="Zoom in"
      >
        <ZoomIn size={16} className="text-gray-600" />
      </button>
      <button
        onClick={onZoomOut}
        className="w-10 h-10 bg-white hover:bg-gray-50 flex items-center justify-center border-b border-gray-200 transition-colors"
        title="Zoom out"
      >
        <ZoomOut size={16} className="text-gray-600" />
      </button>
      <button
        onClick={onReset}
        className="w-10 h-10 bg-white hover:bg-gray-50 flex items-center justify-center transition-colors"
        title="Reset view"
      >
        <RotateCcw size={14} className="text-gray-600" />
      </button>
    </div>
  );
}
