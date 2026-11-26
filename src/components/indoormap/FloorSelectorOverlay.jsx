import React from 'react';

export default function FloorSelectorOverlay({ floors, selectedFloor, onFloorChange }) {
  const display = [...floors].reverse();
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5 z-20">
      {display.map((f) => (
        <button
          key={f}
          onClick={() => onFloorChange(f)}
          className={`w-9 h-9 flex items-center justify-center text-sm font-bold rounded transition-colors shadow-md ${
            selectedFloor === f ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
          title={f === 'G' ? 'Ground Floor' : `Floor ${f}`}
        >
          {f}
        </button>
      ))}
      <span className="text-[9px] font-semibold text-gray-400 uppercase tracking-widest mt-1">Floor</span>
    </div>
  );
}
