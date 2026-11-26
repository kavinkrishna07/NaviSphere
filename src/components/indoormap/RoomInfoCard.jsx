import React, { useState, useEffect } from 'react';
import { X, Navigation } from 'lucide-react';
import { ROOM_IMAGES } from '../../data/floorPlanData.js';
import { getRoomColor, typeIcon } from './roomTheme.js';

export default function RoomInfoCard({ room, onClose, onNavigateHere }) {
  const [visible, setVisible] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    if (room) requestAnimationFrame(() => setVisible(true));
    else setVisible(false);
  }, [room]);

  if (!room) return null;

  const colors = getRoomColor(room.type);
  const roomImage = ROOM_IMAGES?.[room.id];

  return (
    <div
      className={`absolute bottom-0 left-0 right-16 z-30 transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="mx-4 mb-4 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden max-w-lg">
        <div className="h-1.5" style={{ background: colors.stroke }} />

        {roomImage && !imgError && (
          <div className="relative h-32 w-full bg-gray-100 overflow-hidden">
            <img
              src={roomImage}
              alt={`${room.name} — SECE Campus`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 left-2 bg-black/65 text-white text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">
              SECE 360° Tour View
            </span>
          </div>
        )}

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full mb-1.5"
                style={{ background: colors.fill, color: colors.text, border: `1px solid ${colors.stroke}` }}
              >
                {typeIcon(room.type)}{room.type.charAt(0).toUpperCase() + room.type.slice(1)}
              </span>

              <h3 className="text-lg font-bold text-gray-900 leading-tight truncate">{room.name}</h3>

              {room.description && (
                <p className="text-sm text-gray-500 mt-1 leading-snug line-clamp-2">{room.description}</p>
              )}

              {room.tags && room.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {room.tags.map((tag) => (
                    <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={onClose}
              className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <X size={14} className="text-gray-500" />
            </button>
          </div>

          <button
            onClick={() => onNavigateHere?.(room)}
            className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Navigation size={14} />
            Navigate Here
          </button>
        </div>
      </div>
    </div>
  );
}
