import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import tourData from '../data/seceTourData.json';
import {
  MEDIA_BASE,
  normalizeDeg,
  projectSphericalToScreen,
} from '../utils/projection360.js';
import { findPanoramaRoute } from '../utils/streetRouting.js';
import CubePanorama360 from '../components/streetview/CubePanorama360.jsx';
import GroundPathOverlay from '../components/streetview/GroundPathOverlay.jsx';
import StreetArrowHotspots from '../components/streetview/StreetArrowHotspots.jsx';
import CornerMiniMap from '../components/streetview/CornerMiniMap.jsx';
import SearchRouteBar from '../components/streetview/SearchRouteBar.jsx';
import FloorSelector from '../components/streetview/FloorSelector.jsx';
import CameraControls from '../components/streetview/CameraControls.jsx';

const NODES = tourData.nodes;
const START_ID = tourData.startId;
const FLOOR_TARGETS = tourData.floorTargets;
const NAMED_IDS = tourData.namedNodeIds;
const CURATED_IDS = tourData.curatedStopIds;

export default function StreetViewNavigator({ onOpenFloorPlan }) {
  const [currentId, setCurrentId] = useState(START_ID);
  const [destinationId, setDestinationId] = useState('');

  const [yaw, setYaw] = useState(NODES[START_ID]?.initYaw ?? 0);
  const [pitch, setPitch] = useState(NODES[START_ID]?.initPitch ?? 0);
  const [hfov, setHfov] = useState(98);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [minimapExpanded, setMinimapExpanded] = useState(false);

  const [searchText, setSearchText] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const viewportRef = useRef(null);
  const [viewportSize, setViewportSize] = useState({ width: 1280, height: 800 });

  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const lastPtRef = useRef({ x: 0, y: 0 });

  const currentNode = NODES[currentId] || NODES[START_ID];

  useEffect(() => {
    const updateSize = () => {
      if (viewportRef.current) {
        const r = viewportRef.current.getBoundingClientRect();
        setViewportSize({ width: r.width, height: r.height });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (!currentNode) return;
    currentNode.edges.slice(0, 4).forEach((edge) => {
      const target = NODES[edge.to];
      if (!target) return;
      ['f', 'r', 'b', 'l', 'u', 'd'].forEach((face) => {
        const img = new Image();
        img.src = `${MEDIA_BASE}${target.mediaFolder}/${face}/3/0_0.jpg`;
      });
    });
  }, [currentNode]);

  const route = useMemo(
    () => (destinationId ? findPanoramaRoute(NODES, currentId, destinationId) : null),
    [currentId, destinationId]
  );

  const nextRouteNodeId = route?.path?.length >= 2 ? route.path[1] : null;
  const arrived = Boolean(destinationId && currentId === destinationId);

  const stepToNode = useCallback((targetId, incomingYaw = null) => {
    const target = NODES[targetId];
    if (!target) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentId(targetId);
      if (incomingYaw !== null && !Number.isNaN(incomingYaw)) {
        setYaw(incomingYaw);
        setPitch(0);
      } else {
        setYaw(target.initYaw ?? 0);
        setPitch(target.initPitch ?? 0);
      }
      setIsTransitioning(false);
    }, 110);
  }, []);

  const handleSelectDestination = useCallback(
    (destId) => {
      setDestinationId(destId);
      setSearchFocused(false);
      setSearchText('');
      const r = findPanoramaRoute(NODES, currentId, destId);
      if (r && r.path.length >= 2) {
        const firstEdge = currentNode?.edges.find((e) => e.to === r.path[1]);
        if (firstEdge) {
          setYaw(firstEdge.yaw);
          setPitch(-4);
        }
      }
    },
    [currentId, currentNode]
  );

  const handleFloorJump = useCallback(
    (floor) => {
      const targetId = FLOOR_TARGETS[floor];
      if (targetId && NODES[targetId]) stepToNode(targetId);
    },
    [stepToNode]
  );

  const handlePointerDown = (e) => {
    const cx = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const cy = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    draggingRef.current = true;
    movedRef.current = false;
    lastPtRef.current = { x: cx, y: cy };
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const cx = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const cy = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    const dx = cx - lastPtRef.current.x;
    const dy = cy - lastPtRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedRef.current = true;
    lastPtRef.current = { x: cx, y: cy };

    const sens = (hfov / 100) * 0.24;
    setYaw((prev) => normalizeDeg(prev - dx * sens));
    setPitch((prev) => Math.max(-60, Math.min(60, prev + dy * sens)));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleWheel = (e) => {
    setHfov((prev) => Math.max(55, Math.min(115, prev + (e.deltaY > 0 ? 5 : -5))));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') setYaw((y) => normalizeDeg(y - 12));
      else if (e.key === 'ArrowRight') setYaw((y) => normalizeDeg(y + 12));
      else if ((e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') && nextRouteNodeId) {
        const ed = currentNode.edges.find((edge) => edge.to === nextRouteNodeId);
        stepToNode(nextRouteNodeId, ed?.yaw ?? null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nextRouteNodeId, currentNode, stepToNode]);

  const aspect = (viewportSize.width || 1280) / Math.max(1, viewportSize.height || 800);

  const projectedEdges = useMemo(() => {
    if (!currentNode) return [];
    return currentNode.edges.map((edge) => {
      const targetNode = NODES[edge.to];
      const isNextOnRoute = edge.to === nextRouteNodeId;
      const arrowPitch = isNextOnRoute ? -12 : edge.pitch ?? -10;
      const proj = projectSphericalToScreen(edge.yaw, arrowPitch, yaw, pitch, hfov, aspect);
      const nearProj = isNextOnRoute
        ? projectSphericalToScreen(edge.yaw, -38, yaw, pitch, hfov, aspect)
        : null;
      return { ...edge, targetNode, isNextOnRoute, proj, nearProj };
    });
  }, [currentNode, nextRouteNodeId, yaw, pitch, hfov, aspect]);

  const nextRouteEdge = projectedEdges.find((e) => e.isNextOnRoute);

  const destinationOptions = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const id of [...CURATED_IDS, ...NAMED_IDS]) {
      if (seen.has(id) || !NODES[id]) continue;
      seen.add(id);
      list.push(NODES[id]);
    }
    if (!searchText.trim()) return list;
    const q = searchText.toLowerCase();
    return list.filter((n) => n.label.toLowerCase().includes(q));
  }, [searchText]);

  return (
    <div
      ref={viewportRef}
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onMouseLeave={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
      onWheel={handleWheel}
      className="relative w-screen h-screen overflow-hidden bg-slate-950 cursor-grab active:cursor-grabbing select-none touch-none font-sans"
    >
      <CubePanorama360
        mediaFolder={currentNode.mediaFolder}
        yaw={yaw}
        pitch={pitch}
        hfov={hfov}
        viewportSize={viewportSize}
        isTransitioning={isTransitioning}
      />

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/35 via-transparent to-black/45" />

      <GroundPathOverlay nextRouteEdge={nextRouteEdge} />

      <StreetArrowHotspots
        projectedEdges={projectedEdges}
        nextRouteEdge={nextRouteEdge}
        movedRef={movedRef}
        onStepToNode={stepToNode}
        onTurnToYaw={(targetYaw, targetPitch) => {
          setYaw(targetYaw);
          setPitch(targetPitch);
        }}
      />

      <SearchRouteBar
        nodes={NODES}
        startId={START_ID}
        currentId={currentId}
        currentNode={currentNode}
        destinationId={destinationId}
        searchText={searchText}
        searchFocused={searchFocused}
        destinationOptions={destinationOptions}
        route={route}
        nextRouteNodeId={nextRouteNodeId}
        arrived={arrived}
        onSearchTextChange={setSearchText}
        onSearchFocusChange={setSearchFocused}
        onSelectDestination={handleSelectDestination}
        onClearDestination={() => {
          setSearchText('');
          setDestinationId('');
          setSearchFocused(false);
        }}
        onStepToNode={stepToNode}
      />

      <FloorSelector activeFloor={currentNode.floor} onSelectFloor={handleFloorJump} />

      <CameraControls
        onZoomIn={() => setHfov((h) => Math.max(55, h - 10))}
        onZoomOut={() => setHfov((h) => Math.min(115, h + 10))}
        onReset={() => {
          setYaw(currentNode.initYaw ?? 0);
          setPitch(currentNode.initPitch ?? 0);
          setHfov(98);
        }}
      />

      <div onMouseDown={(e) => e.stopPropagation()} onWheel={(e) => e.stopPropagation()}>
        <CornerMiniMap
          nodes={NODES}
          currentId={currentId}
          destinationId={destinationId}
          route={route}
          yaw={yaw}
          expanded={minimapExpanded}
          onToggleExpand={() => setMinimapExpanded((e) => !e)}
          onJumpNode={(id) => stepToNode(id)}
          onOpenFloorPlan={onOpenFloorPlan}
        />
      </div>
    </div>
  );
}
