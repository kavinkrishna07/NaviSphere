import React, { useState } from 'react';
import { Info, ChevronRight } from 'lucide-react';
import { TYPE_COLORS } from './roomTheme.js';

export default function Legend() {
  const [open, setOpen] = useState(false);
  const types = Object.entries(TYPE_COLORS).slice(0, 10);

  return (
    <div className="absolute bottom-6 left-4 z-20">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 bg-white text-gray-600 text-xs font-semibold px-3 py-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors border border-gray-200"
      >
        <Info size={12} />
        Legend
        <ChevronRight size={12} className={`transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>

      {open && (
        <div className="mt-2 bg-white rounded-xl shadow-xl border border-gray-100 p-3 w-48">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Room Types</p>
          <div className="space-y-1">
            {types.map(([type, colors]) => (
              <div key={type} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded flex-shrink-0 border"
                  style={{ background: colors.fill, borderColor: colors.stroke }}
                />
                <span className="text-xs text-gray-600 capitalize">{type}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
