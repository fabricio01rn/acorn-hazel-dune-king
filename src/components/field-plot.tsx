import { useCallback, useEffect, useRef } from "react";
import { PLACES } from "@/data/dossier";
import { fitBounds, project, unproject, type Bounds, type LatLon } from "@/lib/nav";

type Who = "me" | "partner";

type FieldPlotProps = {
  me: LatLon;
  partner: LatLon;
  meId: "01" | "02";
  moveTarget: Who;
  onMove: (who: Who, next: LatLon) => void;
};

function paintVar(name: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export function FieldPlot({ me, partner, meId, moveTarget, onMove }: FieldPlotProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<Who | null>(null);
  const boundsRef = useRef<Bounds | null>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const propsRef = useRef({ me, partner, meId, onMove, moveTarget });
  propsRef.current = { me, partner, meId, onMove, moveTarget };

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { me: a, partner: b, meId: id } = propsRef.current;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(rect.width * dpr);
    const h = Math.floor(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let bounds = boundsRef.current;
    if (!dragRef.current || !bounds) {
      bounds = fitBounds([a, b], rect.width / rect.height);
      boundsRef.current = bounds;
    }

    const green = paintVar("--color-primary", "#3ee87a");
    const fg = paintVar("--color-fg", "#e8f6ea");
    const muted = paintVar("--color-muted", "#8eae96");
    const bg = paintVar("--color-bg", "#07110c");
    const border = paintVar("--color-border", "#234232");

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const latSpan = bounds.north - bounds.south;
    const step = latSpan > 0.4 ? 0.1 : latSpan > 0.12 ? 0.05 : latSpan > 0.04 ? 0.01 : 0.005;
    ctx.strokeStyle = border;
    ctx.fillStyle = muted;
    ctx.lineWidth = dpr;
    ctx.font = `${Math.floor(11 * dpr)}px "Share Tech Mono", ui-monospace, monospace`;

    const latStart = Math.ceil(bounds.south / step) * step;
    for (let lat = latStart; lat < bounds.north; lat += step) {
      const y = project({ lat, lon: bounds.west }, bounds, w, h).y;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(lat.toFixed(3), 8 * dpr, y + 4 * dpr);
    }
    const lonStart = Math.ceil(bounds.west / step) * step;
    for (let lon = lonStart; lon < bounds.east; lon += step) {
      const x = project({ lat: bounds.north, lon }, bounds, w, h).x;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(lon.toFixed(3), x, h - 6 * dpr);
    }

    const pa = project(a, bounds, w, h);
    const pb = project(b, bounds, w, h);
    ctx.strokeStyle = green;
    ctx.setLineDash([6 * dpr, 6 * dpr]);
    ctx.lineWidth = 1.5 * dpr;
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = `${Math.floor(13 * dpr)}px Rajdhani, sans-serif`;
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = muted;
    for (const place of PLACES) {
      if (
        place.lat <= bounds.south ||
        place.lat >= bounds.north ||
        place.lon <= bounds.west ||
        place.lon >= bounds.east
      ) {
        continue;
      }
      const spot = project(place, bounds, w, h);
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, 2.5 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(place.name, spot.x + 6 * dpr, spot.y - 4 * dpr);
    }

    const partnerId = id === "01" ? "02" : "01";
    drawMark(ctx, pb, `EN-${partnerId}`, false, dpr, green, fg, bg);
    drawMark(ctx, pa, `EN-${id}`, true, dpr, green, fg, bg);
  }, []);

  useEffect(() => {
    paint();
  }, [paint, me, partner, meId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      if (!dragRef.current) {
        boundsRef.current = null;
        paint();
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [paint]);

  const moveAt = (who: Who, localX: number, localY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const { me: a, partner: b, onMove: commit } = propsRef.current;
    const bounds =
      boundsRef.current ?? fitBounds([a, b], rect.width / Math.max(rect.height, 1));
    const next = unproject(localX, localY, bounds, rect.width, rect.height);
    commit(who, {
      lat: Math.min(85, Math.max(-85, next.lat)),
      lon: Math.min(180, Math.max(-180, next.lon)),
    });
  };

  return (
    <canvas
      ref={canvasRef}
      className="plot border border-border bg-bg"
      aria-label="Plotador de coordenadas. Arraste os marcadores ou toque o mapa para posicionar o alvo escolhido."
      onPointerDown={(event) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const { me: a, partner: b, moveTarget: target } = propsRef.current;
        const bounds =
          boundsRef.current ?? fitBounds([a, b], rect.width / Math.max(rect.height, 1));
        boundsRef.current = bounds;
        const pa = project(a, bounds, rect.width, rect.height);
        const pb = project(b, bounds, rect.width, rect.height);
        const dMe = Math.hypot(x - pa.x, y - pa.y);
        const dPa = Math.hypot(x - pb.x, y - pb.y);
        let who: Who = target;
        if (dMe < 36 && dMe <= dPa) {
          who = "me";
          offsetRef.current = { x: x - pa.x, y: y - pa.y };
        } else if (dPa < 36) {
          who = "partner";
          offsetRef.current = { x: x - pb.x, y: y - pb.y };
        } else {
          offsetRef.current = { x: 0, y: 0 };
          moveAt(who, x, y);
        }
        dragRef.current = who;
        canvas.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragRef.current) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        moveAt(
          dragRef.current,
          event.clientX - rect.left - offsetRef.current.x,
          event.clientY - rect.top - offsetRef.current.y,
        );
      }}
      onPointerUp={() => {
        dragRef.current = null;
        boundsRef.current = null;
        paint();
      }}
      onPointerCancel={() => {
        dragRef.current = null;
        boundsRef.current = null;
        paint();
      }}
    />
  );
}

function drawMark(
  ctx: CanvasRenderingContext2D,
  point: { x: number; y: number },
  label: string,
  filled: boolean,
  dpr: number,
  green: string,
  fg: string,
  bg: string,
) {
  ctx.beginPath();
  ctx.lineWidth = 2 * dpr;
  ctx.strokeStyle = green;
  ctx.fillStyle = filled ? green : bg;
  ctx.arc(point.x, point.y, 9 * dpr, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.font = `700 ${Math.floor(12 * dpr)}px Rajdhani, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText(label, point.x, point.y + 14 * dpr);
}
