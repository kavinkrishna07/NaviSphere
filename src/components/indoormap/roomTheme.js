import { ROOM_TYPES } from '../../data/floorPlanData.js';

export const TYPE_COLORS = {
  office:    { fill: '#EFF6FF', stroke: '#93C5FD', text: '#1E40AF' },
  lab:       { fill: '#F0FDF4', stroke: '#86EFAC', text: '#166534' },
  classroom: { fill: '#FEFCE8', stroke: '#FDE047', text: '#854D0E' },
  library:   { fill: '#FFF7ED', stroke: '#FDBA74', text: '#9A3412' },
  special:   { fill: '#FDF4FF', stroke: '#D8B4FE', text: '#7C3AED' },
  coe:       { fill: '#FFF1F2', stroke: '#FDA4AF', text: '#BE123C' },
  corridor:  { fill: '#F3F4F6', stroke: '#D1D5DB', text: '#6B7280' },
  staircase: { fill: '#F1F5F9', stroke: '#94A3B8', text: '#475569' },
  lift:      { fill: '#F5F3FF', stroke: '#C4B5FD', text: '#6D28D9' },
  restroom:  { fill: '#F0F9FF', stroke: '#7DD3FC', text: '#0369A1' },
  entrance:  { fill: '#ECFDF5', stroke: '#6EE7B7', text: '#065F46' },
  outdoor:   { fill: '#F7FEE7', stroke: '#BEF264', text: '#3F6212' },
  dining:    { fill: '#FEF3C7', stroke: '#FCD34D', text: '#92400E' },
  medical:   { fill: '#FFF1F2', stroke: '#FCA5A5', text: '#991B1B' },
};

export function typeIcon(type) {
  switch (type) {
    case 'staircase': return '↕ ';
    case 'lift':      return '🛗 ';
    case 'restroom':  return '🚻 ';
    case 'entrance':  return '🚪 ';
    case 'dining':    return '🍽 ';
    case 'medical':   return '🏥 ';
    case 'outdoor':   return '🌿 ';
    default:          return '';
  }
}

export function getRoomColor(type) {
  if (ROOM_TYPES && ROOM_TYPES[type]) {
    const rt = ROOM_TYPES[type];
    return { fill: rt.fill, stroke: rt.stroke, text: rt.textColor || rt.text };
  }
  return TYPE_COLORS[type] || TYPE_COLORS.special;
}

export function darken(hex, amt = 0.1) {
  const c = hex.replace('#', '');
  const num = parseInt(c, 16);
  const r = Math.max(0, (num >> 16) - Math.round(255 * amt));
  const g = Math.max(0, ((num >> 8) & 0xff) - Math.round(255 * amt));
  const b = Math.max(0, (num & 0xff) - Math.round(255 * amt));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}
