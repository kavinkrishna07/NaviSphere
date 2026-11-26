import React from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

export default function CameraControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      className="fixed bottom-4 right-4 z-30 flex flex-col bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-200 overflow-hidden"
    >
      <button
        onClick={onZoomIn}
        className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 border-b border-gray-200 text-gray-700"
        title="Zoom In"
      >
        <ZoomIn size={15} />
      </button>
      <button
        onClick={onZoomOut}
        className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 border-b border-gray-200 text-gray-700"
        title="Zoom Out"
      >
        <ZoomOut size={15} />
      </button>
      <button
        onClick={onReset}
        className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 text-gray-700"
        title="Reset Camera View"
      >
        <RotateCcw size={14} />
      </button>
    </div>
  );
}
