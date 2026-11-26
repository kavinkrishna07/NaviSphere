import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export default function Header({ onOpenDirections, hasRoute }) {
  return (
    <header className="h-[60px] bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-4 z-50 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center shadow-sm">
          <span className="text-white font-black text-lg leading-none">N</span>
        </div>
        <div>
          <h1 className="text-base font-bold text-gray-900 leading-tight">NaviSphere Vazhithunai</h1>
          <p className="text-xs text-gray-400 leading-tight">SECE Indoor Navigation</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenDirections}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
            hasRoute
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
              : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
          }`}
        >
          <Navigation size={12} />
          Directions
        </button>
        <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-3 py-1.5 rounded-full">
          <MapPin size={11} />
          SECE Campus
        </span>
      </div>
    </header>
  );
}
