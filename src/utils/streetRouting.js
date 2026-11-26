/**
 * Dijkstra shortest-path router across all non-hostel 360° SECE panoramas.
 */
export function findPanoramaRoute(nodes, startId, endId) {
  if (!startId || !endId || !nodes[startId] || !nodes[endId]) return null;
  if (startId === endId) {
    return { path: [startId], totalMeters: 0, minutes: 1 };
  }

  const dist = {};
  const prev = {};
  const visited = new Set();
  const keys = Object.keys(nodes);

  for (const k of keys) {
    dist[k] = Infinity;
    prev[k] = null;
  }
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

    for (const edge of nodes[u].edges || []) {
      if (visited.has(edge.to) || !nodes[edge.to]) continue;
      const alt = dist[u] + (edge.distance || 10);
      if (alt < dist[edge.to]) {
        dist[edge.to] = alt;
        prev[edge.to] = u;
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

  const totalMeters = Math.round(dist[endId]);
  return {
    path,
    totalMeters,
    minutes: Math.max(1, Math.round(totalMeters / 65)),
  };
}
