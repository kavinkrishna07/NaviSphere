import React, { useMemo } from 'react';
import { Navigation, MapPin, ArrowUpDown, Footprints, Compass } from 'lucide-react';

export default function DirectionsPanel({
  buildings,
  navigableRooms,
  startRoomId,
  endRoomId,
  pickingTarget,
  onSetStart,
  onSetEnd,
  onSetPickingTarget,
  onSwap,
  onClearRoute,
  route,
  currentFloorKey,
  onJumpToNode,
}) {
  const groupedOptions = useMemo(() => {
    const groups = [];
    buildings.forEach((b) => {
      (b.floors || []).forEach((f) => {
        const floorKey = `${b.id}_${f}`;
        const list = navigableRooms.filter((r) => r.floorKey === floorKey);
        if (list.length > 0) {
          groups.push({
            key: floorKey,
            label: `${b.name} — ${f === 'G' ? 'Ground Floor' : `Floor ${f}`}`,
            rooms: list,
          });
        }
      });
    });
    return groups;
  }, [buildings, navigableRooms]);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="p-3 bg-blue-50/60 border-b border-gray-200 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-blue-800 uppercase tracking-wide flex items-center gap-1.5">
            <Navigation size={12} /> Shortest Path
          </span>
          {(startRoomId || endRoomId) && (
            <button onClick={onClearRoute} className="text-xs text-gray-500 hover:text-gray-800 font-medium">
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200 flex-shrink-0" />
          <select
            value={startRoomId || ''}
            onChange={(e) => onSetStart(e.target.value)}
            className="flex-1 min-w-0 text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-blue-500 text-gray-800"
          >
            <option value="">Choose starting point…</option>
            {groupedOptions.map((g) => (
              <optgroup key={g.key} label={g.label}>
                {g.rooms.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <button
            onClick={() => onSetPickingTarget(pickingTarget === 'start' ? null : 'start')}
            title="Click a room on the map to set Start"
            className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors flex-shrink-0 ${
              pickingTarget === 'start'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Map
          </button>
        </div>

        <div className="flex justify-end pr-12 -my-1">
          <button
            onClick={onSwap}
            disabled={!startRoomId && !endRoomId}
            className="p-1 rounded-full bg-white border border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-300 disabled:opacity-40 shadow-sm transition-colors"
            title="Swap Start & Destination"
          >
            <ArrowUpDown size={12} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-red-500 flex-shrink-0 -ml-0.5" />
          <select
            value={endRoomId || ''}
            onChange={(e) => onSetEnd(e.target.value)}
            className="flex-1 min-w-0 text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-blue-500 text-gray-800"
          >
            <option value="">Choose destination…</option>
            {groupedOptions.map((g) => (
              <optgroup key={g.key} label={g.label}>
                {g.rooms.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <button
            onClick={() => onSetPickingTarget(pickingTarget === 'end' ? null : 'end')}
            title="Click a room on the map to set Destination"
            className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors flex-shrink-0 ${
              pickingTarget === 'end'
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            Map
          </button>
        </div>

        {pickingTarget && (
          <div className="text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
            Click any room on the map to set as{' '}
            <strong>{pickingTarget === 'start' ? 'Start (A)' : 'Destination (B)'}</strong>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {!startRoomId || !endRoomId ? (
          <div className="p-5 text-center text-xs text-gray-500 space-y-2">
            <Compass size={28} className="mx-auto text-blue-400 opacity-80" />
            <p className="font-semibold text-gray-700">Pick Start & Destination</p>
            <p className="leading-relaxed">
              Select both rooms above (or click <strong>Map</strong> to tap rooms directly on the floor plan) to draw the shortest route.
            </p>
          </div>
        ) : !route ? (
          <div className="p-5 text-center text-xs text-red-500">
            No connected route found between those rooms.
          </div>
        ) : (
          <div>
            <div className="p-3 bg-white border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    <Footprints size={12} />
                    {route.minutes} min
                  </span>
                  <span className="text-sm font-bold text-gray-800">{route.totalMeters} m</span>
                </div>
                <span className="text-[11px] text-gray-400">
                  {route.legs.length} {route.legs.length === 1 ? 'floor' : 'legs'}
                </span>
              </div>

              <div className="flex flex-wrap gap-1 mt-2.5">
                {route.legs.map((leg, i) => {
                  const isActive = leg.floorKey === currentFloorKey;
                  const firstNode = leg.nodeIds[0];
                  return (
                    <button
                      key={`${leg.floorKey}-${i}`}
                      onClick={() => onJumpToNode(firstNode)}
                      className={`text-[11px] font-semibold px-2 py-1 rounded-md border transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border-blue-300'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {leg.buildingIcon} {leg.buildingShortName} · {leg.floor === 'G' ? 'G' : `F${leg.floor}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {route.steps.map((step, idx) => {
                const isCurrentFloor = step.floorKey === currentFloorKey;
                const dotColor =
                  step.type === 'start'
                    ? 'bg-emerald-500'
                    : step.type === 'arrive'
                    ? 'bg-red-500'
                    : step.type === 'stairs' || step.type === 'lift'
                    ? 'bg-amber-500'
                    : step.type === 'walkway'
                    ? 'bg-purple-500'
                    : 'bg-blue-500';
                return (
                  <button
                    key={step.id}
                    onClick={() => onJumpToNode(step.nodeId)}
                    className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-left transition-colors ${
                      isCurrentFloor ? 'bg-blue-50/30 hover:bg-blue-50/70' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex flex-col items-center mt-1">
                      <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                      {idx < route.steps.length - 1 && <span className="w-0.5 h-4 bg-gray-200 mt-1" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-800 leading-snug">{step.label}</p>
                      <p className="text-[11px] text-gray-400 truncate mt-0.5">{step.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
