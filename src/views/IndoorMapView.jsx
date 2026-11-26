import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Search, Footprints, X, Compass } from 'lucide-react';
import { BUILDINGS, FLOOR_PLANS, GRAPH_EDGES } from '../data/floorPlanData.js';
import { buildRoomIndex, getNavigableRooms, findShortestPath } from '../utils/indoorRouting.js';
import Header from '../components/indoormap/Header.jsx';
import Sidebar from '../components/indoormap/Sidebar.jsx';
import FloorMapCanvas from '../components/indoormap/FloorMapCanvas.jsx';
import FloorSelectorOverlay from '../components/indoormap/FloorSelectorOverlay.jsx';
import ZoomControls from '../components/indoormap/ZoomControls.jsx';
import RoomInfoCard from '../components/indoormap/RoomInfoCard.jsx';
import Legend from '../components/indoormap/Legend.jsx';
import MapLabel from '../components/indoormap/MapLabel.jsx';

export default function IndoorMapView({ onBackToStreetView }) {
  const [selectedBuilding, setSelectedBuilding] = useState('main_block');
  const [selectedFloor, setSelectedFloor] = useState('G');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [transform, setTransform] = useState({ x: 20, y: 20, scale: 0.75 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, tx: 0, ty: 0 });

  const [sidebarTab, setSidebarTab] = useState('explore');
  const [startRoomId, setStartRoomId] = useState('');
  const [endRoomId, setEndRoomId] = useState('');
  const [pickingTarget, setPickingTarget] = useState(null);

  const svgRef = useRef(null);

  const roomIndex = useMemo(() => buildRoomIndex(BUILDINGS || [], FLOOR_PLANS || {}), []);
  const navigableRooms = useMemo(() => getNavigableRooms(BUILDINGS || [], FLOOR_PLANS || {}), []);
  const route = useMemo(() => {
    if (!startRoomId || !endRoomId) return null;
    return findShortestPath(startRoomId, endRoomId, BUILDINGS || [], FLOOR_PLANS || {}, GRAPH_EDGES || []);
  }, [startRoomId, endRoomId]);

  const currentBuilding = useMemo(
    () => (BUILDINGS || []).find((b) => b.id === selectedBuilding),
    [selectedBuilding]
  );

  const currentFloorKey = `${selectedBuilding}_${selectedFloor}`;
  const currentRooms = useMemo(
    () => FLOOR_PLANS?.[currentFloorKey]?.rooms || [],
    [currentFloorKey]
  );

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results = [];
    if (FLOOR_PLANS && BUILDINGS) {
      BUILDINGS.forEach((b) => {
        (b.floors || []).forEach((floor) => {
          const key = `${b.id}_${floor}`;
          const fp = FLOOR_PLANS[key];
          if (!fp?.rooms) return;
          fp.rooms.forEach((room) => {
            if (
              room.name?.toLowerCase().includes(q) ||
              room.type?.toLowerCase().includes(q) ||
              room.shortName?.toLowerCase().includes(q) ||
              room.description?.toLowerCase().includes(q) ||
              room.tags?.some((t) => t.toLowerCase().includes(q))
            ) {
              results.push({
                ...room,
                _floorKey: key,
                _buildingId: b.id,
                _buildingName: b.shortName || b.name,
                _floor: floor,
              });
            }
          });
        });
      });
    }
    setSearchResults(results);
  }, [searchQuery]);

  const handleBuildingChange = useCallback((id) => {
    setSelectedBuilding(id);
    const b = (BUILDINGS || []).find((item) => item.id === id);
    if (b && b.floors?.length) setSelectedFloor(b.floors[0]);
    setSelectedRoom(null);
    setSearchQuery('');
    setTransform({ x: 20, y: 20, scale: 0.75 });
  }, []);

  const handleFloorChange = useCallback((floor) => {
    setSelectedFloor(floor);
    setSelectedRoom(null);
    setTransform((prev) => ({ ...prev, x: 20, y: 20 }));
  }, []);

  const handleRoomSelect = useCallback(
    (room) => {
      if (pickingTarget === 'start') {
        setStartRoomId(room.id);
        setPickingTarget(null);
        return;
      }
      if (pickingTarget === 'end') {
        setEndRoomId(room.id);
        setPickingTarget(null);
        return;
      }
      if (room._buildingId) setSelectedBuilding(room._buildingId);
      if (room._floor) setSelectedFloor(room._floor);
      else if (room._floorKey) {
        const parts = room._floorKey.split('_');
        setSelectedFloor(parts[parts.length - 1]);
      }
      setSelectedRoom(room);
      if (svgRef.current) {
        const svgRect = svgRef.current.getBoundingClientRect();
        const cx = room.x + room.w / 2;
        const cy = room.y + room.h / 2;
        setTransform((prev) => ({
          scale: prev.scale,
          x: svgRect.width / 2 - cx * prev.scale,
          y: svgRect.height / 2 - cy * prev.scale,
        }));
      }
      setSearchQuery('');
    },
    [pickingTarget]
  );

  const handleJumpToNode = useCallback(
    (nodeId) => {
      const node = roomIndex[nodeId];
      if (!node) return;
      setSelectedBuilding(node.buildingId);
      setSelectedFloor(node.floor);
      if (svgRef.current) {
        const svgRect = svgRef.current.getBoundingClientRect();
        const cx = node.x + node.w / 2;
        const cy = node.y + node.h / 2;
        setTransform((prev) => ({
          scale: prev.scale,
          x: svgRect.width / 2 - cx * prev.scale,
          y: svgRect.height / 2 - cy * prev.scale,
        }));
      }
    },
    [roomIndex]
  );

  const handleJumpLeg = useCallback((buildingId, floor) => {
    setSelectedBuilding(buildingId);
    setSelectedFloor(floor);
    setTransform((prev) => ({ ...prev, x: 20, y: 20 }));
  }, []);

  const handleNavigateHere = useCallback(
    (room) => {
      setEndRoomId(room.id);
      setSelectedRoom(null);
      setSidebarTab('directions');
      if (!startRoomId) setPickingTarget('start');
    },
    [startRoomId]
  );

  const handleSwapRoute = useCallback(() => {
    setStartRoomId(endRoomId);
    setEndRoomId(startRoomId);
  }, [startRoomId, endRoomId]);

  const handleClearRoute = useCallback(() => {
    setStartRoomId('');
    setEndRoomId('');
    setPickingTarget(null);
  }, []);

  const handleMouseDown = useCallback(
    (e) => {
      if (e.button !== 0) return;
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY, tx: transform.x, ty: transform.y });
      e.currentTarget.style.cursor = 'grabbing';
    },
    [transform]
  );

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setTransform((prev) => ({ ...prev, x: dragStart.tx + dx, y: dragStart.ty + dy }));
    },
    [isDragging, dragStart]
  );

  const handleMouseUp = useCallback((e) => {
    setIsDragging(false);
    if (e.currentTarget) e.currentTarget.style.cursor = 'grab';
  }, []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    setTransform((prev) => {
      const newScale = Math.min(4, Math.max(0.3, prev.scale * factor));
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return prev;
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      return {
        x: mx - (mx - prev.x) * (newScale / prev.scale),
        y: my - (my - prev.y) * (newScale / prev.scale),
        scale: newScale,
      };
    });
  }, []);

  const handleDoubleClick = useCallback((e) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    setTransform((prev) => {
      const newScale = Math.min(4, prev.scale * 1.4);
      return {
        x: mx - (mx - prev.x) * (newScale / prev.scale),
        y: my - (my - prev.y) * (newScale / prev.scale),
        scale: newScale,
      };
    });
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.addEventListener('wheel', handleWheel, { passive: false });
    return () => svg.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === '+' || e.key === '=') {
        setTransform((prev) => ({ ...prev, scale: Math.min(4, prev.scale * 1.15) }));
      } else if (e.key === '-') {
        setTransform((prev) => ({ ...prev, scale: Math.max(0.3, prev.scale * 0.87) }));
      } else if (e.key === 'ArrowLeft') {
        setTransform((prev) => ({ ...prev, x: prev.x + 40 }));
      } else if (e.key === 'ArrowRight') {
        setTransform((prev) => ({ ...prev, x: prev.x - 40 }));
      } else if (e.key === 'ArrowUp') {
        setTransform((prev) => ({ ...prev, y: prev.y + 40 }));
      } else if (e.key === 'ArrowDown') {
        setTransform((prev) => ({ ...prev, y: prev.y - 40 }));
      } else if (e.key === 'Escape') {
        setSelectedRoom(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans overflow-hidden">
      <Header
        onOpenDirections={() => setSidebarTab((t) => (t === 'directions' ? 'explore' : 'directions'))}
        hasRoute={Boolean(route)}
      />

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden sm:flex">
          <Sidebar
            buildings={BUILDINGS || []}
            selectedBuilding={selectedBuilding}
            selectedFloor={selectedFloor}
            onBuildingChange={handleBuildingChange}
            onFloorChange={handleFloorChange}
            currentRooms={currentRooms}
            selectedRoom={selectedRoom}
            onRoomSelect={handleRoomSelect}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchResults={searchResults}
            sidebarTab={sidebarTab}
            onSidebarTabChange={setSidebarTab}
            navigableRooms={navigableRooms}
            startRoomId={startRoomId}
            endRoomId={endRoomId}
            pickingTarget={pickingTarget}
            onSetStart={(id) => {
              setStartRoomId(id);
              setPickingTarget(null);
              if (id) handleJumpToNode(id);
            }}
            onSetEnd={(id) => {
              setEndRoomId(id);
              setPickingTarget(null);
            }}
            onSetPickingTarget={setPickingTarget}
            onSwap={handleSwapRoute}
            onClearRoute={handleClearRoute}
            route={route}
            currentFloorKey={currentFloorKey}
            onJumpToNode={handleJumpToNode}
          />
        </aside>

        <div className="relative flex-1 overflow-hidden bg-[#E8EAED]">
          <MapLabel building={currentBuilding} floor={selectedFloor} />

          {route && (
            <div className="hidden lg:flex absolute top-3 right-4 z-20 items-center gap-2 bg-white/95 backdrop-blur-sm border border-blue-200 rounded-full shadow-md px-3.5 py-1.5">
              <Footprints size={14} className="text-blue-600" />
              <span className="text-xs font-bold text-gray-800">
                {route.minutes} min ({route.totalMeters} m)
              </span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-600 max-w-[200px] truncate">
                {roomIndex[startRoomId]?.shortName || roomIndex[startRoomId]?.name} →{' '}
                {roomIndex[endRoomId]?.shortName || roomIndex[endRoomId]?.name}
              </span>
              <button onClick={handleClearRoute} className="ml-1 text-gray-400 hover:text-gray-700" title="Clear route">
                <X size={13} />
              </button>
            </div>
          )}

          <svg
            ref={svgRef}
            className="w-full h-full"
            style={{ cursor: pickingTarget ? 'crosshair' : isDragging ? 'grabbing' : 'grab' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onDoubleClick={handleDoubleClick}
          >
            {currentRooms.length > 0 ? (
              <FloorMapCanvas
                rooms={currentRooms}
                transform={transform}
                selectedRoom={selectedRoom}
                hoveredRoom={hoveredRoom}
                onRoomClick={handleRoomSelect}
                onRoomHover={setHoveredRoom}
                onRoomLeave={() => setHoveredRoom(null)}
                currentFloorKey={currentFloorKey}
                route={route}
                startRoomId={startRoomId}
                endRoomId={endRoomId}
                onJumpLeg={handleJumpLeg}
              />
            ) : (
              <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fill="#9CA3AF">
                Select a building and floor to view the map
              </text>
            )}
          </svg>

          {currentBuilding?.floors && (
            <FloorSelectorOverlay
              floors={currentBuilding.floors}
              selectedFloor={selectedFloor}
              onFloorChange={handleFloorChange}
            />
          )}

          <ZoomControls
            onZoomIn={() => setTransform((prev) => ({ ...prev, scale: Math.min(4, prev.scale * 1.2) }))}
            onZoomOut={() => setTransform((prev) => ({ ...prev, scale: Math.max(0.3, prev.scale * 0.83) }))}
            onReset={() => setTransform({ x: 20, y: 20, scale: 0.75 })}
          />

          <RoomInfoCard
            room={selectedRoom}
            onClose={() => setSelectedRoom(null)}
            onNavigateHere={handleNavigateHere}
          />

          <Legend />

          <div className="sm:hidden absolute top-3 left-3 right-3 z-20">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rooms…"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white/95 border border-gray-200 rounded-lg shadow focus:outline-none focus:border-blue-400 backdrop-blur-sm"
              />
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur text-xs text-gray-500 px-2 py-0.5 rounded shadow-sm border border-gray-200 font-mono select-none pointer-events-none">
            {Math.round(transform.scale * 100)}%
          </div>

          {onBackToStreetView && (
            <button
              onClick={onBackToStreetView}
              className="fixed bottom-6 right-4 z-[60] bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 border-2 border-white transition-transform hover:scale-105"
            >
              <Compass size={15} />
              Back to 360° Street View
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
