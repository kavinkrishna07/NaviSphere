import React, { useMemo } from 'react';
import { Search, Building2, Layers, MapPin, X, ChevronRight, Navigation } from 'lucide-react';
import { getRoomColor } from './roomTheme.js';
import DirectionsPanel from './DirectionsPanel.jsx';

function RoomRow({ room, selected, onClick }) {
  const colors = getRoomColor(room.type);
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors text-sm ${
        selected ? 'bg-blue-50 border-r-2 border-blue-500' : 'hover:bg-gray-50'
      }`}
    >
      <span className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: colors.stroke }} />
      <span className={`flex-1 truncate ${selected ? 'text-blue-700 font-semibold' : 'text-gray-700'}`}>
        {room.name}
      </span>
      {selected && <MapPin size={12} className="text-blue-500 flex-shrink-0" />}
    </button>
  );
}

function SearchResultRow({ room, selected, onClick }) {
  const colors = getRoomColor(room.type);
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-left transition-colors border-b border-gray-50 ${
        selected ? 'bg-blue-50' : 'hover:bg-gray-50'
      }`}
    >
      <span className="inline-block w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0" style={{ background: colors.stroke }} />
      <div className="flex-1 min-w-0">
        <div className={`text-sm truncate ${selected ? 'text-blue-700 font-semibold' : 'text-gray-700 font-medium'}`}>
          {room.name}
        </div>
        <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 flex-wrap">
          {room._buildingName && (
            <span className="text-blue-600 font-medium">
              {room._buildingName} ({room._floor === 'G' ? 'Ground' : `F${room._floor}`})
            </span>
          )}
          <span className="capitalize">{room.type}</span>
          {room.tags?.slice(0, 2).map((t) => (
            <span key={t} className="bg-gray-100 px-1.5 rounded text-gray-500">{t}</span>
          ))}
        </div>
      </div>
    </button>
  );
}

export default function Sidebar({
  buildings,
  selectedBuilding,
  selectedFloor,
  onBuildingChange,
  onFloorChange,
  currentRooms,
  selectedRoom,
  onRoomSelect,
  searchQuery,
  onSearchChange,
  searchResults,
  sidebarTab,
  onSidebarTabChange,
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
  const currentBuilding = buildings.find((b) => b.id === selectedBuilding);

  const grouped = useMemo(() => {
    const g = {};
    (currentRooms || []).forEach((r) => {
      if (!g[r.type]) g[r.type] = [];
      g[r.type].push(r);
    });
    return g;
  }, [currentRooms]);

  const typeOrder = [
    'entrance', 'office', 'classroom', 'lab', 'library', 'special', 'coe',
    'corridor', 'staircase', 'lift', 'restroom', 'dining', 'medical', 'outdoor',
  ];

  return (
    <div className="flex flex-col w-[300px] min-w-[300px] bg-white border-r border-gray-200 shadow-sm z-10">
      <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50/70 p-1 gap-1">
        <button
          onClick={() => onSidebarTabChange('explore')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
            sidebarTab === 'explore' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Building2 size={13} />
          Explore
        </button>
        <button
          onClick={() => onSidebarTabChange('directions')}
          className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
            sidebarTab === 'directions' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Navigation size={13} />
          Directions
          {route && <span className="w-2 h-2 rounded-full bg-blue-500" />}
        </button>
      </div>

      {sidebarTab === 'directions' ? (
        <DirectionsPanel
          buildings={buildings}
          navigableRooms={navigableRooms}
          startRoomId={startRoomId}
          endRoomId={endRoomId}
          pickingTarget={pickingTarget}
          onSetStart={onSetStart}
          onSetEnd={onSetEnd}
          onSetPickingTarget={onSetPickingTarget}
          onSwap={onSwap}
          onClearRoute={onClearRoute}
          route={route}
          currentFloorKey={currentFloorKey}
          onJumpToNode={onJumpToNode}
        />
      ) : (
        <>
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search rooms, labs, offices…"
                className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="border-b border-gray-100">
            <div className="px-3 pt-2 pb-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Buildings</p>
            </div>
            <div className="max-h-[180px] overflow-y-auto">
              {buildings.map((b) => (
                <button
                  key={b.id}
                  onClick={() => onBuildingChange(b.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-colors text-left ${
                    selectedBuilding === b.id
                      ? 'bg-blue-50 text-blue-700 font-semibold border-r-2 border-blue-500'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-lg leading-none">{b.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium">{b.name}</div>
                    <div className="text-xs text-gray-400 truncate">{b.description}</div>
                  </div>
                  {selectedBuilding === b.id && <ChevronRight size={14} className="text-blue-500 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {currentBuilding && (
            <div className="px-3 py-2 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Floor</p>
              <div className="flex gap-1 flex-wrap">
                {currentBuilding.floors.map((f) => (
                  <button
                    key={f}
                    onClick={() => onFloorChange(f)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      selectedFloor === f ? 'bg-blue-500 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {f === 'G' ? 'Ground' : `Floor ${f}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto">
            {searchQuery ? (
              <div>
                <p className="px-3 py-2 text-xs text-gray-400 font-semibold uppercase tracking-wide">
                  {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                </p>
                {searchResults.length === 0 ? (
                  <div className="px-3 py-6 text-center text-sm text-gray-400">No rooms found</div>
                ) : (
                  searchResults.map((room) => (
                    <SearchResultRow
                      key={room.id}
                      room={room}
                      selected={selectedRoom?.id === room.id}
                      onClick={() => onRoomSelect(room)}
                    />
                  ))
                )}
              </div>
            ) : (
              <div>
                {typeOrder.filter((t) => grouped[t]?.length).map((type) => (
                  <div key={type}>
                    <div className="px-3 py-1.5 bg-gray-50 border-y border-gray-100 sticky top-0">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                        <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: getRoomColor(type).stroke }} />
                        {type}
                      </p>
                    </div>
                    {grouped[type].map((room) => (
                      <RoomRow
                        key={room.id}
                        room={room}
                        selected={selectedRoom?.id === room.id}
                        onClick={() => onRoomSelect(room)}
                      />
                    ))}
                  </div>
                ))}
                {(!currentRooms || currentRooms.length === 0) && (
                  <div className="px-3 py-10 text-center">
                    <Layers size={28} className="mx-auto text-gray-300 mb-2" />
                    <p className="text-sm text-gray-400">No rooms on this floor</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
