export const MEDIA_BASE = 'https://campustour.sece.ac.in/media/';

export function normalizeDeg(deg) {
  return ((deg % 360) + 360) % 360;
}

export function angleDelta(targetDeg, currentDeg) {
  return ((targetDeg - currentDeg + 540) % 360) - 180;
}

export function formatNodeLabel(node) {
  if (!node) return '';
  const l = node.label || '';
  if (/^pano089/i.test(l)) return 'First Floor Corridor';
  if (/^pano090/i.test(l)) return 'Second Floor Corridor';
  if (/^pano\d+/i.test(l)) return node.floor === 'G' ? 'Campus Walkway' : `Floor ${node.floor} Corridor`;
  return l;
}

/**
 * Project a spherical direction (targetYaw, targetPitch) into viewport percentages (0..100)
 * matching our CSS 3D cube coordinate system (+X right, +Y down, -Z forward).
 */
export function projectSphericalToScreen(targetYaw, targetPitch, camYaw, camPitch, hfov, aspect) {
  const dy = ((targetYaw - camYaw) * Math.PI) / 180;
  const tp = (targetPitch * Math.PI) / 180;
  const cp = (camPitch * Math.PI) / 180;

  const vx = Math.sin(dy) * Math.cos(tp);
  const vy0 = -Math.sin(tp);
  const forward0 = Math.cos(dy) * Math.cos(tp);

  const vy = vy0 * Math.cos(cp) + forward0 * Math.sin(cp);
  const fCam = -vy0 * Math.sin(cp) + forward0 * Math.cos(cp);

  const halfTan = Math.tan(((hfov / 2) * Math.PI) / 180);

  if (fCam <= 0.12) {
    return {
      visible: false,
      x: 50,
      y: 50,
      deltaYaw: angleDelta(targetYaw, camYaw),
      depth: fCam,
    };
  }

  const ndcX = vx / (fCam * halfTan);
  const ndcY = (vy * aspect) / (fCam * halfTan);
  const x = 50 + ndcX * 50;
  const y = 50 + ndcY * 50;

  return {
    visible: x >= -15 && x <= 115 && y >= -15 && y <= 115,
    x,
    y,
    deltaYaw: angleDelta(targetYaw, camYaw),
    depth: fCam,
  };
}
