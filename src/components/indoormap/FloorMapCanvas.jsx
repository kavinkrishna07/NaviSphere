import React, { useMemo } from 'react';
import { getRoomColor, typeIcon, darken } from './roomTheme.js';

export default function FloorMapCanvas({
  rooms,
  transform,
  selectedRoom,
  hoveredRoom,
  onRoomClick,
  onRoomHover,
  onRoomLeave,
  currentFloorKey,
  route,
  startRoomId,
  endRoomId,
  onJumpLeg,
}) {
  const { x, y, scale } = transform;

  const floorLegs = useMemo(() => {
    if (!route?.legs) return [];
    return route.legs.filter((l) => l.floorKey === currentFloorKey);
  }, [route, currentFloorKey]);

  if (!rooms || rooms.length === 0) {
    return (
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fill="#9CA3AF">
        Select a building and floor to view the map
      </text>
    );
  }

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#C0C4CC" strokeWidth="0.5" opacity="0.4" />
        </pattern>
        <filter id="roomShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#2563EB" floodOpacity="0.4" />
        </filter>
        <filter id="hoverShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#6B7280" floodOpacity="0.3" />
        </filter>
        <filter id="routeGlow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1A73E8" floodOpacity="0.35" />
        </filter>
      </defs>
      <rect x="-500" y="-500" width="4000" height="3000" fill="url(#grid)" />

      {rooms.map((room) => {
        const isStart = startRoomId === room.id;
        const isEnd = endRoomId === room.id;
        const isSelected = selectedRoom && selectedRoom.id === room.id;
        const isHovered = hoveredRoom && hoveredRoom.id === room.id && !isSelected;
        const colors = getRoomColor(room.type);

        let fill = colors.fill;
        let stroke = colors.stroke;
        const textColor = isSelected || isStart || isEnd ? '#FFFFFF' : colors.text;

        if (isEnd) {
          fill = '#EA4335';
          stroke = '#B91C1C';
        } else if (isStart) {
          fill = '#10B981';
          stroke = '#047857';
        } else if (isSelected) {
          fill = '#3B82F6';
          stroke = '#2563EB';
        } else if (isHovered) {
          fill = darken(colors.fill, 0.08);
        }

        const showLabel = room.w >= 70 || room.h >= 40;
        const showShort = room.w < 110 && room.h < 55;
        const label = showShort ? room.shortName || room.name : room.name;
        const icon = typeIcon(room.type);
        const cid = `clip-${room.id}`;

        return (
          <g
            key={room.id}
            style={{ cursor: 'pointer', transition: 'all 0.15s ease' }}
            onClick={() => onRoomClick(room)}
            onMouseEnter={() => onRoomHover(room)}
            onMouseLeave={onRoomLeave}
          >
            <defs>
              <clipPath id={cid}>
                <rect x={room.x + 4} y={room.y + 4} width={room.w - 8} height={room.h - 8} />
              </clipPath>
            </defs>

            <rect
              x={room.x}
              y={room.y}
              width={room.w}
              height={room.h}
              rx="6"
              ry="6"
              fill={fill}
              stroke={stroke}
              strokeWidth={isSelected || isStart || isEnd ? 2.5 : 1.5}
              filter={
                isSelected || isStart || isEnd
                  ? 'url(#roomShadow)'
                  : isHovered
                  ? 'url(#hoverShadow)'
                  : undefined
              }
            />

            {showLabel && (
              <text
                x={room.x + room.w / 2}
                y={room.y + room.h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={11}
                fontWeight={isSelected || isStart || isEnd ? '700' : '500'}
                fill={textColor}
                clipPath={`url(#${cid})`}
                style={{ pointerEvents: 'none', userSelect: 'none', fontFamily: 'Inter, sans-serif' }}
              >
                {icon && room.w >= 100 ? `${icon}${label}` : label}
              </text>
            )}

            {room.w >= 150 && room.h >= 70 && !isSelected && !isStart && !isEnd && (
              <text
                x={room.x + room.w / 2}
                y={room.y + room.h / 2 + 14}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="8.5"
                fontWeight="500"
                fill={colors.text}
                opacity="0.65"
                clipPath={`url(#${cid})`}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {room.type.toUpperCase()}
              </text>
            )}
          </g>
        );
      })}

      {floorLegs.map((leg, idx) => {
        if (!leg.points || leg.points.length === 0) return null;
        const ptsAttr = leg.points.map((p) => `${p.x},${p.y}`).join(' ');
        const firstPt = leg.points[0];
        const lastPt = leg.points[leg.points.length - 1];
        const hasStartHere = leg.nodeIds[0] === startRoomId;
        const hasEndHere = leg.nodeIds[leg.nodeIds.length - 1] === endRoomId;

        return (
          <g key={`route-leg-${idx}`}>
            {leg.points.length >= 2 && (
              <g style={{ pointerEvents: 'none' }} filter="url(#routeGlow)">
                <polyline
                  points={ptsAttr}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points={ptsAttr}
                  fill="none"
                  stroke="#1A73E8"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points={ptsAttr}
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="route-flow"
                />
              </g>
            )}

            {hasStartHere && (
              <g transform={`translate(${firstPt.x}, ${firstPt.y})`} style={{ pointerEvents: 'none' }}>
                <circle r="15" fill="#10B981" stroke="#FFFFFF" strokeWidth="3" />
                <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="12" fontWeight="800">
                  A
                </text>
              </g>
            )}

            {hasEndHere && (
              <g transform={`translate(${lastPt.x}, ${lastPt.y})`} style={{ pointerEvents: 'none' }}>
                <circle r="16" fill="#EA4335" stroke="#FFFFFF" strokeWidth="3" />
                <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="12" fontWeight="800">
                  B
                </text>
              </g>
            )}

            {leg.transition && (
              <g
                transform={`translate(${lastPt.x}, ${lastPt.y - 26})`}
                onClick={(e) => {
                  e.stopPropagation();
                  onJumpLeg?.(leg.transition.toBuildingId, leg.transition.toFloor);
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect x="-82" y="-14" width="164" height="26" rx="13" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
                <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                  {leg.transition.edgeType === 'walkway'
                    ? `→ ${leg.transition.toBuildingName}`
                    : `${leg.transition.edgeType === 'lift' ? 'Lift' : 'Stairs'} → ${
                        leg.transition.toFloor === 'G' ? 'Ground' : `Floor ${leg.transition.toFloor}`
                      }`}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}
