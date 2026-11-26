import React from 'react';

export default function MapLabel({ building, floor }) {
  if (!building) return null;
  return (
    <div className="absolute top-16 sm:top-3 left-3 z-10 bg-white/90 backdrop-blur-sm rounded-lg shadow px-3 py-1.5 flex items-center gap-2 border border-gray-100">
      <span className="text-base">{building.icon}</span>
      <div>
        <p className="text-xs font-bold text-gray-800 leading-tight">{building.name}</p>
        <p className="text-xs text-gray-400">{floor === 'G' ? 'Ground Floor' : `Floor ${floor}`}</p>
      </div>
    </div>
  );
}
