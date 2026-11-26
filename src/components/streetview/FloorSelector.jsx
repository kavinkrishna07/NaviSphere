import React from 'react';

export default function FloorSelector({ activeFloor, onSelectFloor }) {
  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      className="fixed right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-1"
    >
      {['3', '2', '1', 'G'].map((f) => {
        const active = activeFloor === f;
        return (
          <button
            key={f}
            onClick={() => onSelectFloor(f)}
            title={f === 'G' ? 'Ground Floor (Admin)' : `Floor ${f}`}
            className={`w-9 h-9 rounded-lg font-bold text-sm shadow-lg border transition-all cursor-pointer ${
              active
                ? 'bg-[#1A73E8] text-white border-white scale-105'
                : 'bg-white/95 text-gray-800 border-gray-200 hover:bg-blue-50'
            }`}
          >
            {f}
          </button>
        );
      })}
      <span className="text-[9px] font-bold text-white/90 uppercase tracking-widest mt-0.5 drop-shadow">
        Floor
      </span>
    </div>
  );
}
