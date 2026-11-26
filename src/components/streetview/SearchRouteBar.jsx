import React from 'react';
import { Search, Navigation, X, MapPin, Footprints, ArrowUp } from 'lucide-react';
import { formatNodeLabel } from '../../utils/projection360.js';

export default function SearchRouteBar({
  nodes,
  startId,
  currentId,
  currentNode,
  destinationId,
  searchText,
  searchFocused,
  destinationOptions,
  route,
  nextRouteNodeId,
  arrived,
  onSearchTextChange,
  onSearchFocusChange,
  onSelectDestination,
  onClearDestination,
  onStepToNode,
}) {
  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
      className="fixed top-4 left-4 right-4 sm:right-auto sm:w-[370px] z-40 space-y-2"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        <div className="flex items-center px-3.5 py-2.5 gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#1A73E8] flex items-center justify-center flex-shrink-0">
            <Search size={14} className="text-white" />
          </div>
          <input
            type="text"
            value={searchText}
            onFocus={() => onSearchFocusChange(true)}
            onChange={(e) => {
              onSearchTextChange(e.target.value);
              onSearchFocusChange(true);
            }}
            placeholder={
              destinationId && nodes[destinationId]
                ? `To: ${nodes[destinationId].label}`
                : 'Choose destination (e.g. Library, Makerspace)…'
            }
            className="flex-1 text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
          />
          {(searchText || destinationId) && (
            <button
              onClick={onClearDestination}
              className="text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              title="Clear destination"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="px-3.5 py-1.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-gray-600 truncate">
            <MapPin size={12} className="text-[#1A73E8] flex-shrink-0" />
            <strong className="text-gray-900 truncate">{currentNode.label}</strong>
            <span className="text-gray-400">
              • {currentNode.floor === 'G' ? 'Ground' : `Floor ${currentNode.floor}`}
            </span>
          </span>
          {currentId !== startId && (
            <button
              onClick={() => onStepToNode(startId)}
              className="text-[#1A73E8] hover:underline font-semibold flex-shrink-0 ml-2"
            >
              Main Gate
            </button>
          )}
        </div>

        {searchFocused && (
          <div className="max-h-64 overflow-y-auto border-t border-gray-100 divide-y divide-gray-50">
            {destinationOptions.length === 0 ? (
              <div className="px-4 py-3 text-xs text-gray-400 text-center">
                No matching campus places found
              </div>
            ) : (
              destinationOptions.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectDestination(item.id)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-left hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Navigation size={13} className="text-[#1A73E8] flex-shrink-0" />
                    <span className="text-xs font-semibold text-gray-800 truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-400 flex-shrink-0 ml-2">
                    {item.floor === 'G' ? 'Ground' : `Floor ${item.floor}`}
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {route && !searchFocused && (
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-blue-100 px-3.5 py-2.5 flex items-center justify-between gap-2">
          {arrived ? (
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Arrived at {nodes[destinationId]?.label}!
            </div>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1 bg-[#1A73E8] text-white text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0">
                <Footprints size={12} />
                {route.minutes} min
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-gray-800 truncate">
                  {route.totalMeters} m • {route.path.length - 1} steps left
                </p>
                <p className="text-[11px] text-gray-500 truncate">
                  Next: {formatNodeLabel(nodes[nextRouteNodeId])}
                </p>
              </div>
            </div>
          )}

          {!arrived && nextRouteNodeId && (
            <button
              onClick={() => {
                const ed = currentNode.edges.find((e) => e.to === nextRouteNodeId);
                onStepToNode(nextRouteNodeId, ed?.yaw ?? null);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#1A73E8] hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 flex-shrink-0 shadow-sm cursor-pointer"
            >
              Push
              <ArrowUp size={13} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
