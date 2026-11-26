/**
 * pathfinding.js
 * Dijkstra shortest-path routing + corridor-waypoint SVG geometry
 * for NaviSphere SECE Indoor Map.
 */

export function buildRoomIndex(buildings = [], floorPlans = {}) {
  const index = {};
  buildings.forEach((b) => {
    (b.floors || []).forEach((floor) => {
      const floorKey = `${b.id}_${floor}`;
      const fp = floorPlans[floorKey];
      if (!fp?.rooms) return;
      fp.rooms.forEach((room) => {
        index[room.id] = {
          ...room,
          buildingId: b.id,
          buildingName: b.name,
          buildingShortName: b.shortName || b.name,
          buildingIcon: b.icon,
          floor,
          floorKey,
        };
      });
    });
  });
  return index;
}

export function getNavigableRooms(buildings = [], floorPlans = {}) {
  const index = buildRoomIndex(buildings, floorPlans);
  return Object.values(index).filter(
    (r) => r.type !== 'corridor' && r.w >= 40
  );
}

/**
 * Uniform edge weights:
 * - Standard indoor/corridor/door/walkway hop = 10m
 * - Stairs floor change = 20m (preferred over lift by default)
 * - Lift floor change = 35m
 */
export function getUniformEdgeCost(edge) {
  if (edge.type === 'stairs') return 20;
  if (edge.type === 'lift') return 35;
  return 10;
}

function centerOf(room) {
  return {
    x: Math.round(room.x + room.w / 2),
    y: Math.round(room.y + room.h / 2),
  };
}

function getCorridorCenterY(floorPlan) {
  const mainCorr = floorPlan?.rooms?.find((r) => r.type === 'corridor' && r.w >= 800);
  return mainCorr ? Math.round(mainCorr.y + mainCorr.h / 2) : 445;
}

function pushPoint(points, pt) {
  const last = points[points.length - 1];
  if (!last || last.x !== pt.x || last.y !== pt.y) {
    points.push(pt);
  }
}

/**
 * Convert a sequence of same-floor room nodes into clean corridor-aligned SVG waypoints
 * so the blue route exits doors into the corridor instead of cutting diagonally through walls.
 */
function buildFloorPolyline(nodeIds, roomIndex, floorPlans) {
  if (!nodeIds.length) return [];
  const firstRoom = roomIndex[nodeIds[0]];
  if (!firstRoom) return [];

  const corridorY = getCorridorCenterY(floorPlans[firstRoom.floorKey]);
  const points = [];

  for (let i = 0; i < nodeIds.length; i++) {
    const curr = roomIndex[nodeIds[i]];
    if (!curr) continue;
    const c = centerOf(curr);

    if (i === 0) {
      if (curr.type === 'corridor') {
        const next = nodeIds[1] ? roomIndex[nodeIds[1]] : null;
        pushPoint(points, next ? { x: centerOf(next).x, y: corridorY } : c);
      } else {
        pushPoint(points, c);
      }
      continue;
    }

    const prev = roomIndex[nodeIds[i - 1]];
    if (!prev) continue;
    const p = centerOf(prev);

    if (curr.type === 'corridor' && prev.type !== 'corridor') {
      // Exit prev room straight into corridor centerline
      pushPoint(points, { x: p.x, y: corridorY });
    } else if (prev.type === 'corridor' && curr.type !== 'corridor') {
      // Walk along corridor centerline to curr room's x, then enter curr room
      pushPoint(points, { x: c.x, y: corridorY });
      pushPoint(points, c);
    } else if (curr.type === 'corridor' && prev.type === 'corridor') {
      pushPoint(points, { x: c.x, y: corridorY });
    } else {
      // Direct adjacent room-to-room door hop
      pushPoint(points, c);
    }
  }

  return points;
}

export function findShortestPath(startId, endId, buildings, floorPlans, edges) {
  if (!startId || !endId) return null;
  const roomIndex = buildRoomIndex(buildings, floorPlans);
  if (!roomIndex[startId] || !roomIndex[endId]) return null;

  if (startId === endId) {
    const room = roomIndex[startId];
    return {
      path: [startId],
      totalMeters: 0,
      minutes: 1,
      legs: [
        {
          buildingId: room.buildingId,
          buildingName: room.buildingName,
          buildingIcon: room.buildingIcon,
          floor: room.floor,
          floorKey: room.floorKey,
          nodeIds: [startId],
          points: [centerOf(room)],
          transition: null,
        },
      ],
      steps: [
        {
          id: 'step-0',
          type: 'arrive',
          floorKey: room.floorKey,
          buildingId: room.buildingId,
          floor: room.floor,
          nodeId: startId,
          label: `You are already at ${room.name}`,
          detail: `${room.buildingName} • ${room.floor === 'G' ? 'Ground Floor' : `Floor ${room.floor}`}`,
        },
      ],
    };
  }

  // Build undirected adjacency list
  const adj = {};
  Object.keys(roomIndex).forEach((id) => {
    adj[id] = [];
  });

  edges.forEach((edge) => {
    if (!roomIndex[edge.from] || !roomIndex[edge.to]) return;
    const cost = getUniformEdgeCost(edge);
    adj[edge.from].push({ to: edge.to, cost, edgeType: edge.type });
    adj[edge.to].push({ to: edge.from, cost, edgeType: edge.type });
  });

  // Dijkstra
  const dist = {};
  const prev = {};
  const prevEdgeType = {};
  const visited = new Set();
  const keys = Object.keys(roomIndex);

  keys.forEach((k) => {
    dist[k] = Infinity;
    prev[k] = null;
    prevEdgeType[k] = null;
  });
  dist[startId] = 0;

  while (visited.size < keys.length) {
    let u = null;
    let min = Infinity;
    for (const k of keys) {
      if (!visited.has(k) && dist[k] < min) {
        min = dist[k];
        u = k;
      }
    }
    if (!u || dist[u] === Infinity || u === endId) break;
    visited.add(u);

    for (const neighbor of adj[u] || []) {
      if (visited.has(neighbor.to)) continue;
      const alt = dist[u] + neighbor.cost;
      if (alt < dist[neighbor.to]) {
        dist[neighbor.to] = alt;
        prev[neighbor.to] = u;
        prevEdgeType[neighbor.to] = neighbor.edgeType;
      }
    }
  }

  if (dist[endId] === Infinity) return null;

  const path = [];
  let curr = endId;
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  // Group consecutive nodes by floorKey into legs
  const legs = [];
  let currentLeg = null;

  path.forEach((nodeId, idx) => {
    const node = roomIndex[nodeId];
    if (!currentLeg || currentLeg.floorKey !== node.floorKey) {
      if (currentLeg) {
        const edgeType = prevEdgeType[nodeId] || 'stairs';
        currentLeg.transition = {
          edgeType,
          toNodeId: nodeId,
          toBuildingId: node.buildingId,
          toBuildingName: node.buildingShortName,
          toFloor: node.floor,
          toFloorKey: node.floorKey,
        };
      }
      currentLeg = {
        buildingId: node.buildingId,
        buildingName: node.buildingName,
        buildingShortName: node.buildingShortName,
        buildingIcon: node.buildingIcon,
        floor: node.floor,
        floorKey: node.floorKey,
        nodeIds: [nodeId],
        points: [],
        transition: null,
      };
      legs.push(currentLeg);
    } else {
      currentLeg.nodeIds.push(nodeId);
    }
  });

  legs.forEach((leg) => {
    leg.points = buildFloorPolyline(leg.nodeIds, roomIndex, floorPlans);
  });

  // Build concise human-readable turn-by-turn steps
  const steps = [];
  const startNode = roomIndex[path[0]];
  steps.push({
    id: 'step-start',
    type: 'start',
    floorKey: startNode.floorKey,
    buildingId: startNode.buildingId,
    floor: startNode.floor,
    nodeId: startNode.id,
    label: `Start at ${startNode.name}`,
    detail: `${startNode.buildingName} • ${startNode.floor === 'G' ? 'Ground Floor' : `Floor ${startNode.floor}`}`,
  });

  for (let i = 1; i < path.length; i++) {
    const fromNode = roomIndex[path[i - 1]];
    const toNode = roomIndex[path[i]];
    const edgeType = prevEdgeType[path[i]];
    const isLast = i === path.length - 1;

    if (fromNode.buildingId !== toNode.buildingId) {
      steps.push({
        id: `step-${i}`,
        type: 'walkway',
        floorKey: toNode.floorKey,
        buildingId: toNode.buildingId,
        floor: toNode.floor,
        nodeId: toNode.id,
        label: `Walk to ${toNode.buildingName}`,
        detail: `Exit ${fromNode.buildingShortName} → enter ${toNode.name}`,
      });
    } else if (fromNode.floor !== toNode.floor) {
      const floorLabel = toNode.floor === 'G' ? 'Ground Floor' : `Floor ${toNode.floor}`;
      const via = edgeType === 'lift' ? 'Lift' : 'Stairs';
      steps.push({
        id: `step-${i}`,
        type: edgeType === 'lift' ? 'lift' : 'stairs',
        floorKey: toNode.floorKey,
        buildingId: toNode.buildingId,
        floor: toNode.floor,
        nodeId: toNode.id,
        label: `Take ${via} to ${floorLabel}`,
        detail: `${fromNode.buildingShortName} • ${fromNode.floor === 'G' ? 'Ground' : `F${fromNode.floor}`} → ${toNode.floor === 'G' ? 'Ground' : `F${toNode.floor}`}`,
      });
    } else if (toNode.type === 'corridor' && !isLast) {
      steps.push({
        id: `step-${i}`,
        type: 'corridor',
        floorKey: toNode.floorKey,
        buildingId: toNode.buildingId,
        floor: toNode.floor,
        nodeId: toNode.id,
        label: `Walk along ${toNode.name}`,
        detail: `${toNode.buildingShortName} • ${toNode.floor === 'G' ? 'Ground Floor' : `Floor ${toNode.floor}`}`,
      });
    } else if (!isLast) {
      steps.push({
        id: `step-${i}`,
        type: 'pass',
        floorKey: toNode.floorKey,
        buildingId: toNode.buildingId,
        floor: toNode.floor,
        nodeId: toNode.id,
        label: `Head toward ${toNode.name}`,
        detail: `${toNode.buildingShortName} • ${toNode.floor === 'G' ? 'Ground Floor' : `Floor ${toNode.floor}`}`,
      });
    }
  }

  const endNode = roomIndex[path[path.length - 1]];
  steps.push({
    id: 'step-arrive',
    type: 'arrive',
    floorKey: endNode.floorKey,
    buildingId: endNode.buildingId,
    floor: endNode.floor,
    nodeId: endNode.id,
    label: `Arrive at ${endNode.name}`,
    detail: `${endNode.buildingName} • ${endNode.floor === 'G' ? 'Ground Floor' : `Floor ${endNode.floor}`}`,
  });

  const totalMeters = dist[endId];
  return {
    path,
    totalMeters,
    minutes: Math.max(1, Math.round(totalMeters / 65)),
    legs,
    steps,
    roomIndex,
  };
}
