import React from 'react';

export default function GroundPathOverlay({ nextRouteEdge }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="gmapsBlueRibbon" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1A73E8" stopOpacity="0.96" />
          <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.90" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {nextRouteEdge && nextRouteEdge.proj.visible && (
        <g>
          {(() => {
            const tx = (nextRouteEdge.proj.x / 100) * 1000;
            const ty = Math.min(540, Math.max(210, (nextRouteEdge.proj.y / 100) * 600));
            const bx = nextRouteEdge.nearProj?.visible
              ? Math.max(150, Math.min(850, (nextRouteEdge.nearProj.x / 100) * 1000))
              : 500;
            const midX = (bx + tx) / 2;
            const midY = (600 + ty) / 2;

            return (
              <>
                <polygon
                  points={`${bx - 42},600 ${tx - 12},${ty} ${tx + 12},${ty} ${bx + 42},600`}
                  fill="url(#gmapsBlueRibbon)"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeOpacity="0.85"
                />
                <line
                  x1={bx}
                  y1="600"
                  x2={tx}
                  y2={ty}
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  className="route-flow"
                  strokeLinecap="round"
                />
                <polyline
                  points={`${midX - 20},${midY + 12} ${midX},${midY - 8} ${midX + 20},${midY + 12}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            );
          })()}
        </g>
      )}
    </svg>
  );
}
