export type LatLon = { lat: number; lon: number };

const EARTH_M = 6_371_000;

export function haversine(a: LatLon, b: LatLon): number {
  const φ1 = (a.lat * Math.PI) / 180;
  const φ2 = (b.lat * Math.PI) / 180;
  const Δφ = ((b.lat - a.lat) * Math.PI) / 180;
  const Δλ = ((b.lon - a.lon) * Math.PI) / 180;
  const h =
    Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  return 2 * EARTH_M * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/** Azimute verdadeiro, graus a partir do norte, sentido horário. */
export function bearing(a: LatLon, b: LatLon): number {
  const φ1 = (a.lat * Math.PI) / 180;
  const φ2 = (b.lat * Math.PI) / 180;
  const Δλ = ((b.lon - a.lon) * Math.PI) / 180;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

/** Seta do distintivo: azimute real menos a proa da bússola. 0 = frente. */
export function relativeBearing(azimuth: number, heading: number): number {
  return (azimuth - heading + 360) % 360;
}

export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters)) return "—";
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} km`;
}

export function formatDeg(deg: number): string {
  if (!Number.isFinite(deg)) return "—";
  return `${Math.round((deg + 360) % 360)}°`;
}

export function cardinal(deg: number): string {
  const dirs = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
  return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8] ?? "N";
}

export function relativePhrase(rel: number): string {
  const a = ((rel % 360) + 360) % 360;
  if (a < 15 || a >= 345) return "Parceiro à frente";
  if (a < 60) return "À frente, à direita";
  if (a < 120) return "À direita";
  if (a < 165) return "Atrás, à direita";
  if (a < 195) return "Parceiro atrás";
  if (a < 240) return "Atrás, à esquerda";
  if (a < 300) return "À esquerda";
  return "À frente, à esquerda";
}

export function blePacket(me: LatLon, target: LatLon, ping: boolean): string {
  const f = (n: number) => n.toFixed(6);
  return `${f(me.lat)},${f(me.lon)},${f(target.lat)},${f(target.lon)},${ping ? 1 : 0}`;
}

export type Bounds = { north: number; south: number; west: number; east: number };

/** Enquadra os pontos sem distorcer graus (corrige a convergência do meridiano). */
export function fitBounds(points: LatLon[], aspect: number): Bounds {
  const lat0 = points.reduce((sum, p) => sum + p.lat, 0) / points.length;
  const cos = Math.max(0.2, Math.cos((lat0 * Math.PI) / 180));
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    const x = p.lon * cos;
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, p.lat);
    maxY = Math.max(maxY, p.lat);
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  let halfW = Math.max((maxX - minX) / 2, 0.006 * cos) * 1.55;
  let halfH = Math.max((maxY - minY) / 2, 0.006) * 1.55;
  const safeAspect = Math.max(0.4, aspect);
  if (halfW / halfH > safeAspect) halfH = halfW / safeAspect;
  else halfW = halfH * safeAspect;
  return {
    north: cy + halfH,
    south: cy - halfH,
    west: (cx - halfW) / cos,
    east: (cx + halfW) / cos,
  };
}

export function project(
  p: LatLon,
  bounds: Bounds,
  width: number,
  height: number,
): { x: number; y: number } {
  const x = ((p.lon - bounds.west) / (bounds.east - bounds.west)) * width;
  const y = ((bounds.north - p.lat) / (bounds.north - bounds.south)) * height;
  return { x, y };
}

export function unproject(
  x: number,
  y: number,
  bounds: Bounds,
  width: number,
  height: number,
): LatLon {
  return {
    lon: bounds.west + (x / width) * (bounds.east - bounds.west),
    lat: bounds.north - (y / height) * (bounds.north - bounds.south),
  };
}
