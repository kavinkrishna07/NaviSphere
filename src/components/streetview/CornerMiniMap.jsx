import React, { useMemo } from 'react';
import { Maximize2, Minimize2, Map as MapIcon } from 'lucide-react';

export default function CornerMiniMap({
  nodes,
  currentId,
  destinationId,
  route,
  yaw,
  expanded,
  onToggleExpand,
  onJumpNode,
  onOpenFloorPlan,
}) {
  const current = nodes[currentId];

  const routeSet = useMemo(() => {
    const s = new Set();
    if (!route?.path) return s;
    for (let i = 0; i < route.path.length - 1; i++) {
      s.add(`${route.path[i]}->${route.path[i + 1]}`);
      s.add(`${route.path[i + 1]}->${route.path[i]}`);
    }
    return s;
  }, [route]);

  const fovCone = useMemo(() => {
    if (!current) return '';
    const rad = ((yaw - 90) * Math.PI) / 180;
    const half = (40 * Math.PI) / 180;
    const r = 85;
    const x1 = current.x + Math.cos(rad - half) * r;
    const y1 = current.y + Math.sin(rad - half) * r;
    const x2 = current.x + Math.cos(rad + half) * r;
    const y2 = current.y + Math.sin(rad + half) * r;
    return `M ${current.x} ${current.y} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
  }, [current, yaw]);

  const viewBox = useMemo(() => {
    if (expanded || !current) return '0 0 1000 700';
    const w = 360;
    const h = 250;
    const vx = Math.max(0, Math.min(1000 - w, current.x - w / 2));
    const vy = Math.max(0, Math.min(700 - h, current.y - h / 2));
    return `${vx} ${vy} ${w} ${h}`;
  }, [expanded, current]);

  return (
    <div
      className={`pointer-events-auto fixed bottom-4 left-4 z-30 bg-white/95 backdrop-blur-md border border-gray-200 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
        expanded ? 'w-[340px] sm:w-[480px] h-[340px]' : 'w-[210px] sm:w-[250px] h-[165px]'
      }`}
    >
      <div className="px-2.5 py-1.5 bg-white border-b border-gray-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-800 truncate">
            {current?.label}
          </span>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={onOpenFloorPlan}
            title="Open Full 2D Indoor Floor Plan"
            className="px-1.5 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 text-[10px] font-semibold flex items-center gap-1 transition-colors"
          >
            <MapIcon size={10} />
            2D Plan
          </button>
          <button
            onClick={onToggleExpand}
            className="p-1 rounded hover:bg-gray-100 text-gray-600"
            title={expanded ? 'Minimize Map' : 'Expand Campus Map'}
          >
            {expanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          </button>
        </div>
      </div>

      <svg viewBox={viewBox} className="w-full h-[calc(100%-30px)] bg-[#E8EAED]">
        {Object.values(nodes).map((node) =>
          node.edges.map((edge, idx) => {
            if (node.id > edge.to) return null;
            const target = nodes[edge.to];
            if (!target) return null;
            const onRoute = routeSet.has(`${node.id}->${edge.to}`);
            return (
              <line
                key={`${node.id}-${edge.to}-${idx}`}
                x1={node.x}
                y1={node.y}
                x2={target.x}
                y2={target.y}
                stroke={onRoute ? '#1A73E8' : '#CBD5E1'}
                strokeWidth={onRoute ? (expanded ? 6 : 5) : expanded ? 2 : 1.8}
                strokeLinecap="round"
              />
            );
          })
        )}

        {route?.path?.length >= 2 && (
          <polyline
            points={route.path
              .map((id) => nodes[id])
              .filter(Boolean)
              .map((n) => `${n.x},${n.y}`)
              .join(' ')}
            fill="none"
            stroke="#1A73E8"
            strokeWidth={expanded ? 6 : 5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {fovCone && <path d={fovCone} fill="rgba(26, 115, 232, 0.25)" />}

        {Object.values(nodes).map((node) => {
          const isCurr = node.id === currentId;
          const isDest = node.id === destinationId;
          const isNamed = !/^pano\d+/i.test(node.label);

          if (!isCurr && !isDest && !isNamed && !expanded) return null;

          return (
            <g key={node.id} onClick={() => onJumpNode(node.id)} className="cursor-pointer">
              <circle
                cx={node.x}
                cy={node.y}
                r={isCurr ? 9 : isDest ? 8 : isNamed ? 4.5 : 2.5}
                fill={isCurr ? '#1A73E8' : isDest ? '#EA4335' : isNamed ? '#475569' : '#94A3B8'}
                stroke="#FFFFFF"
                strokeWidth={isCurr || isDest ? 2.5 : 1}
              />
              {(isCurr || isDest) && (
                <text
                  x={node.x}
                  y={node.y - 12}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0F172A"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {node.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
