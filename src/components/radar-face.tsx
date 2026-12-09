import { useEffect, useRef } from "react";

type RadarFaceProps = {
  powered: boolean;
  booting: boolean;
  bootLabel: string;
  distanceLabel: string;
  relativeDeg: number;
  headingDeg: number;
  alerting: boolean;
  targetCallsign: string;
  phrase: string;
};

function cssVar(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export function RadarFace({
  powered,
  booting,
  bootLabel,
  distanceLabel,
  relativeDeg,
  headingDeg,
  alerting,
  targetCallsign,
  phrase,
}: RadarFaceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ powered, booting, relativeDeg, headingDeg, alerting });
  stateRef.current = { powered, booting, relativeDeg, headingDeg, alerting };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let sweep = 0;
    let stopped = false;

    const draw = () => {
      if (stopped) return;
      const parent = canvas.parentElement;
      const size = parent ? Math.min(parent.clientWidth, parent.clientHeight) : 320;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const px = Math.max(32, Math.floor(size * dpr));
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = px;
        canvas.height = px;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const live = stateRef.current;
      const green = cssVar("--color-primary", "#3ee87a");
      const dim = cssVar("--color-primary-dim", "#1c6b3c");
      const alertC = cssVar("--color-alert", "#ff4d5e");
      const fg = cssVar("--color-fg", "#e8f6ea");
      const bg = cssVar("--color-bg", "#07110c");
      const border = cssVar("--color-border", "#234232");
      const w = canvas.width;
      const cx = w / 2;
      const cy = w / 2;
      const r = w * 0.46;

      ctx.clearRect(0, 0, w, w);
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = live.powered ? dim : border;
      ctx.lineWidth = Math.max(1, w * 0.004);
      ctx.globalAlpha = live.powered ? 1 : 0.55;
      for (const k of [0.34, 0.67, 1]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * k, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let d = 0; d < 360; d += 10) {
        const a = ((d - 90) * Math.PI) / 180;
        const inner = r * (d % 30 === 0 ? 0.88 : 0.94);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (live.powered) {
        if (!live.booting && !reduce) sweep = (sweep + 0.015) % (Math.PI * 2);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(reduce ? -Math.PI / 2 : sweep);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r * 0.98, -0.42, 0);
        ctx.closePath();
        ctx.fillStyle = live.alerting ? "rgba(255, 77, 94, 0.18)" : "rgba(62, 232, 122, 0.16)";
        ctx.fill();
        ctx.restore();

        const north = ((-live.headingDeg - 90) * Math.PI) / 180;
        ctx.fillStyle = fg;
        ctx.font = `${Math.floor(w * 0.05)}px "Share Tech Mono", ui-monospace, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("N", cx + Math.cos(north) * r * 0.76, cy + Math.sin(north) * r * 0.76);

        if (!live.booting) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((live.relativeDeg * Math.PI) / 180);
          ctx.fillStyle = green;
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.58);
          ctx.lineTo(r * 0.085, -r * 0.18);
          ctx.lineTo(r * 0.032, -r * 0.18);
          ctx.lineTo(r * 0.032, r * 0.2);
          ctx.lineTo(-r * 0.032, r * 0.2);
          ctx.lineTo(-r * 0.032, -r * 0.18);
          ctx.lineTo(-r * 0.085, -r * 0.18);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        ctx.fillStyle = live.alerting ? alertC : green;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(3, w * 0.016), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r - w * 0.01);
      ctx.lineTo(cx - w * 0.02, cy - r + w * 0.018);
      ctx.lineTo(cx + w * 0.02, cy - r + w * 0.018);
      ctx.closePath();
      ctx.fill();

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  const label = powered
    ? `Tela do distintivo apontando para ${targetCallsign}. ${phrase}. ${distanceLabel}.`
    : "Tela do distintivo desligada.";

  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="kicker mb-2 text-center">Frente do distintivo</p>
      <div
        className={`bezel relative aspect-square w-full p-5 ${alerting && powered ? "bezel-alert" : ""}`}
        role="img"
        aria-label={label}
      >
        <div className="relative h-full w-full">
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
          <div className="pointer-events-none absolute inset-0">
            {powered && booting ? (
              <p className="num absolute inset-0 flex items-center justify-center text-xl">{bootLabel}</p>
            ) : null}
            {powered && !booting ? (
              <p
                className={`num absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-surface px-3 py-1 text-2xl ${alerting ? "num-alert" : ""}`}
              >
                {distanceLabel}
              </p>
            ) : null}
            {!powered ? (
              <p className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-muted">
                Desligado
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
