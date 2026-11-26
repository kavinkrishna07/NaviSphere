import React, { useState, useEffect, useMemo } from 'react';
import { MEDIA_BASE } from '../../utils/projection360.js';

const CUBE_R = 500;
const CUBE_FACES = [
  { key: 'f', transform: `rotateY(0deg) translateZ(-${CUBE_R}px)` },
  { key: 'r', transform: `rotateY(-90deg) translateZ(-${CUBE_R}px)` },
  { key: 'b', transform: `rotateY(180deg) translateZ(-${CUBE_R}px)` },
  { key: 'l', transform: `rotateY(90deg) translateZ(-${CUBE_R}px)` },
  { key: 'u', transform: `rotateX(-90deg) translateZ(-${CUBE_R}px)` },
  { key: 'd', transform: `rotateX(90deg) translateZ(-${CUBE_R}px)` },
];

export default function CubePanorama360({
  mediaFolder,
  yaw,
  pitch,
  hfov,
  viewportSize,
  isTransitioning,
}) {
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    setLoadedCount(0);
  }, [mediaFolder]);

  const focalPx = useMemo(() => {
    const w = Math.max(viewportSize.width || 1280, (viewportSize.height || 800) * 0.85);
    const halfTan = Math.tan(((hfov / 2) * Math.PI) / 180);
    return Math.round(w / (2 * halfTan));
  }, [viewportSize.width, viewportSize.height, hfov]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-950 select-none pointer-events-none">
      {/* Low-res instant blur backdrop while cube tiles decode */}
      <img
        src={`${MEDIA_BASE}${mediaFolder.replace(/_0$/, '')}_t.jpg`}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover blur-sm scale-105 transition-opacity duration-300 ${
          loadedCount >= 6 ? 'opacity-0' : 'opacity-70'
        }`}
      />

      {/* 3D Perspective Stage */}
      <div
        className="absolute inset-0"
        style={{
          perspective: `${focalPx}px`,
          perspectiveOrigin: '50% 50%',
          opacity: isTransitioning ? 0.85 : 1,
        }}
      >
        {/* 3D Camera Pivot — strictly preserve-3d, no transition/opacity/overflow */}
        <div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
            transformOrigin: '50% 50%',
            transform: `translateZ(${focalPx}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`,
          }}
        >
          {CUBE_FACES.map(({ key, transform }) => (
            <img
              key={`${mediaFolder}-${key}`}
              src={`${MEDIA_BASE}${mediaFolder}/${key}/3/0_0.jpg`}
              alt=""
              draggable={false}
              onLoad={() => setLoadedCount((c) => c + 1)}
              style={{
                position: 'absolute',
                width: `${CUBE_R * 2 + 8}px`,
                height: `${CUBE_R * 2 + 8}px`,
                left: '50%',
                top: '50%',
                marginLeft: `${-(CUBE_R + 4)}px`,
                marginTop: `${-(CUBE_R + 4)}px`,
                transform,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: 'none',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
