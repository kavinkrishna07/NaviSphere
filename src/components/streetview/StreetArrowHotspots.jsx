import React from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatNodeLabel } from '../../utils/projection360.js';

export default function StreetArrowHotspots({
  projectedEdges,
  nextRouteEdge,
  movedRef,
  onStepToNode,
  onTurnToYaw,
}) {
  return (
    <>
      {projectedEdges
        .filter((e) => e.proj.visible && e.targetNode)
        .map((edge) => {
          const clampedY = Math.max(24, Math.min(78, edge.proj.y));
          const clampedX = Math.max(6, Math.min(94, edge.proj.x));
          const isNext = edge.isNextOnRoute;

          return (
            <button
              key={edge.to}
              onMouseDown={(ev) => ev.stopPropagation()}
              onClick={(ev) => {
                ev.stopPropagation();
                if (!movedRef.current) {
                  onStepToNode(edge.to, edge.yaw);
                }
              }}
              style={{
                left: `${clampedX}%`,
                top: `${clampedY}%`,
              }}
              className={`-translate-x-1/2 -translate-y-1/2 absolute flex flex-col items-center gap-1 cursor-pointer transition-transform hover:scale-110 active:scale-95 ${
                isNext ? 'z-30' : 'z-20 opacity-90 hover:opacity-100'
              }`}
            >
              <div
                className={`w-14 h-9 rounded-full flex items-center justify-center border-2 shadow-2xl ${
                  isNext
                    ? 'bg-[#1A73E8] border-white shadow-blue-500/70 animate-bounce'
                    : 'bg-white/90 border-gray-300 text-gray-800 hover:bg-white'
                }`}
                style={{ transform: 'perspective(160px) rotateX(45deg)' }}
              >
                <ArrowUp
                  size={20}
                  strokeWidth={3}
                  className={isNext ? 'text-white' : 'text-gray-800'}
                />
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shadow-lg border ${
                  isNext
                    ? 'bg-[#1A73E8] text-white border-white/80'
                    : 'bg-black/75 text-white border-white/25 backdrop-blur-sm'
                }`}
              >
                {formatNodeLabel(edge.targetNode)}
                {edge.distance ? ` · ${Math.round(edge.distance)}m` : ''}
              </span>
            </button>
          );
        })}

      {nextRouteEdge && !nextRouteEdge.proj.visible && (
        <button
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onTurnToYaw(nextRouteEdge.yaw, -4);
          }}
          className={`fixed top-1/2 -translate-y-1/2 z-30 flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#1A73E8] hover:bg-blue-600 text-white border-2 border-white shadow-2xl text-xs font-bold cursor-pointer ${
            nextRouteEdge.proj.deltaYaw < 0 ? 'left-4' : 'right-16'
          }`}
        >
          {nextRouteEdge.proj.deltaYaw < 0 && <ChevronLeft size={16} />}
          <span>
            {nextRouteEdge.proj.deltaYaw < 0 ? 'Turn Left' : 'Turn Right'} →{' '}
            {formatNodeLabel(nextRouteEdge.targetNode)}
          </span>
          {nextRouteEdge.proj.deltaYaw >= 0 && <ChevronRight size={16} />}
        </button>
      )}
    </>
  );
}
