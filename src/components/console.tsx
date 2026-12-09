import { useEffect, useMemo, useRef, useState } from "react";
import { Bluetooth, Compass, Cpu, Crosshair, LocateFixed, Radio, Wrench } from "lucide-react";
import { BenchView } from "@/components/bench-view";
import { CoordField } from "@/components/coord-field";
import { DossierView } from "@/components/dossier-view";
import { FieldPlot } from "@/components/field-plot";
import { RadarFace } from "@/components/radar-face";
import { DEFAULT_ME, DEFAULT_PARTNER, PLACES } from "@/data/dossier";
import { playBoot, playPing } from "@/lib/audio";
import {
  bearing,
  blePacket,
  cardinal,
  formatDeg,
  formatDistance,
  haversine,
  relativeBearing,
  relativePhrase,
  type LatLon,
} from "@/lib/nav";

type Tab = "op" | "dossier" | "bench";
type Who = "me" | "partner";
type GpsState = "idle" | "searching" | "lock" | "denied" | "unsupported";
type CompassMode = "manual" | "absolute" | "relative";

const BOOT = ["3V3 OK", "QMC5883L", "NIMBLE", "HAVERSINE"];

function near(a: LatLon, b: LatLon): boolean {
  return Math.abs(a.lat - b.lat) < 0.0004 && Math.abs(a.lon - b.lon) < 0.0004;
}

export function Console() {
  const [tab, setTab] = useState<Tab>("op");
  const [powered, setPowered] = useState(true);
  const [booting, setBooting] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const [meId, setMeId] = useState<"01" | "02">("01");
  const [me, setMe] = useState<LatLon>(DEFAULT_ME);
  const [partner, setPartner] = useState<LatLon>(DEFAULT_PARTNER);
  const [heading, setHeading] = useState(0);
  const [compassMode, setCompassMode] = useState<CompassMode>("manual");
  const [moveTarget, setMoveTarget] = useState<Who>("partner");
  const [gps, setGps] = useState<GpsState>("idle");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [alertUntil, setAlertUntil] = useState(0);
  const [now, setNow] = useState(0);
  const [copied, setCopied] = useState(false);
  const gpsWatch = useRef<number | null>(null);
  const compassOn = useRef(false);
  const orientationRef = useRef<(event: DeviceOrientationEvent) => void>(() => {});
  const orientationListener = useRef<((event: DeviceOrientationEvent) => void) | null>(null);

  const partnerId = meId === "01" ? "02" : "01";
  const distance = haversine(me, partner);
  const azimuth = bearing(me, partner);
  const relative = relativeBearing(azimuth, heading);
  const phrase = relativePhrase(relative);
  const alerting = powered && alertUntil > now;
  const packet = useMemo(() => blePacket(me, partner, alerting), [me, partner, alerting]);

  useEffect(() => {
    if (!booting) return;
    if (bootStep >= BOOT.length) {
      setBooting(false);
      return;
    }
    const timer = window.setTimeout(() => setBootStep((step) => step + 1), 520);
    return () => window.clearTimeout(timer);
  }, [booting, bootStep]);

  useEffect(() => {
    if (alertUntil <= Date.now()) return;
    const timer = window.setInterval(() => setNow(Date.now()), 120);
    return () => window.clearInterval(timer);
  }, [alertUntil]);

  useEffect(() => {
    orientationRef.current = (event: DeviceOrientationEvent) => {
      const apple = event as DeviceOrientationEvent & { webkitCompassHeading?: number };
      if (typeof apple.webkitCompassHeading === "number" && !Number.isNaN(apple.webkitCompassHeading)) {
        setHeading(apple.webkitCompassHeading);
        setCompassMode("absolute");
        return;
      }
      if (event.alpha == null || Number.isNaN(event.alpha)) return;
      setHeading((360 - event.alpha) % 360);
      setCompassMode(event.absolute ? "absolute" : "relative");
    };
    const listener = (event: DeviceOrientationEvent) => orientationRef.current(event);
    orientationListener.current = listener;
    return () => {
      if (gpsWatch.current != null) navigator.geolocation.clearWatch(gpsWatch.current);
      window.removeEventListener("deviceorientation", listener);
    };
  }, []);

  async function enableCompass() {
    const orientation = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    try {
      if (typeof orientation.requestPermission === "function") {
        const result = await orientation.requestPermission();
        if (result !== "granted") {
          setCompassMode("manual");
          return;
        }
      }
    } catch {
      setCompassMode("manual");
      return;
    }
    const listener = orientationListener.current;
    if (!compassOn.current && listener) {
      window.addEventListener("deviceorientation", listener);
      compassOn.current = true;
    }
    setCompassMode("absolute");
  }

  function useManualHeading(value: number) {
    setHeading(value);
    setCompassMode("manual");
    if (compassOn.current && orientationListener.current) {
      window.removeEventListener("deviceorientation", orientationListener.current);
      compassOn.current = false;
    }
  }

  function togglePower() {
    if (powered) {
      setPowered(false);
      setBooting(false);
      setAlertUntil(0);
      return;
    }
    setPowered(true);
    setBooting(true);
    setBootStep(0);
    if (soundOn) playBoot();
  }

  function sendPing() {
    if (!powered || booting) return;
    const until = Date.now() + 2600;
    setAlertUntil(until);
    setNow(Date.now());
    if (soundOn) playPing();
  }

  function toggleGps() {
    if (gps === "lock" || gps === "searching") {
      if (gpsWatch.current != null) navigator.geolocation.clearWatch(gpsWatch.current);
      gpsWatch.current = null;
      setGps("idle");
      setAccuracy(null);
      return;
    }
    if (!("geolocation" in navigator)) {
      setGps("unsupported");
      return;
    }
    setGps("searching");
    gpsWatch.current = navigator.geolocation.watchPosition(
      (position) => {
        setMe({ lat: position.coords.latitude, lon: position.coords.longitude });
        setAccuracy(position.coords.accuracy);
        setGps("lock");
      },
      () => {
        setGps("denied");
        setAccuracy(null);
      },
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 12000 },
    );
  }

  async function copyPacket() {
    try {
      await navigator.clipboard.writeText(packet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  const gpsLabel =
    gps === "lock"
      ? `GPS ±${Math.round(accuracy ?? 0)} m`
      : gps === "searching"
        ? "Buscando GPS"
        : gps === "denied"
          ? "GPS negado"
          : gps === "unsupported"
            ? "Sem GPS neste aparelho"
            : "GPS do celular";

  const compassLabel =
    compassMode === "manual"
      ? "Proa manual"
      : compassMode === "absolute"
        ? "Bússola do celular"
        : "Proa sem norte absoluto";

  return (
    <main className="deck min-h-screen pb-28 md:pb-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-5">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="kicker">Corpo de Encanadores · telemetria</p>
            <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">
              Rastreadores dos Encanadores
            </h1>
            <p className="mt-1 max-w-xl text-muted">
              Console de bancada do distintivo. A seta usa a mesma conta do firmware: azimute
              verdadeiro menos a bússola.
            </p>
          </div>
          <Mark />
        </header>

        <div className="hidden gap-2 md:flex" role="tablist" aria-label="Seções">
          <TabButton id="op" current={tab} onSelect={setTab} label="Operação" />
          <TabButton id="dossier" current={tab} onSelect={setTab} label="Dossiê" />
          <TabButton id="bench" current={tab} onSelect={setTab} label="Bancada" />
        </div>

        {tab === "op" ? (
          <div role="tabpanel" aria-label="Operação" className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-4">
              <RadarFace
                powered={powered}
                booting={booting}
                bootLabel={BOOT[bootStep] ?? "PRONTO"}
                distanceLabel={formatDistance(distance)}
                relativeDeg={relative}
                headingDeg={heading}
                alerting={alerting}
                targetCallsign={`Encanador ${partnerId}`}
                phrase={phrase}
              />
              <div className="grid grid-cols-3 gap-2">
                <Stat label="Distância" value={formatDistance(distance)} />
                <Stat label={`Azimute ${cardinal(azimuth)}`} value={formatDeg(azimuth)} />
                <Stat label="Seta" value={formatDeg(relative)} alert={alerting} />
              </div>
              <p className="text-center font-display text-xl font-bold">
                {powered && !booting ? phrase : "Distintivo em espera"}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <section className="panel flex flex-col gap-4 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="kicker">SS12D00G3</p>
                    <p className="font-display text-lg font-bold">
                      {powered ? (booting ? "Armando" : "Em operação") : "Desligado"}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    className="switch"
                    aria-checked={powered}
                    aria-label={powered ? "Desligar distintivo" : "Ligar distintivo"}
                    onClick={togglePower}
                  >
                    <span className="switch-knob" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className={`btn ${meId === "01" ? "btn-on" : ""}`}
                    onClick={() => setMeId("01")}
                  >
                    Eu sou 01
                  </button>
                  <button
                    type="button"
                    className={`btn ${meId === "02" ? "btn-on" : ""}`}
                    onClick={() => setMeId("02")}
                  >
                    Eu sou 02
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn" onClick={toggleGps}>
                    <LocateFixed className="size-4" aria-hidden />
                    {gpsLabel}
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setMe(partner);
                      setPartner(me);
                    }}
                  >
                    Trocar lados
                  </button>
                  <button
                    type="button"
                    className={`btn ${soundOn ? "btn-on" : ""}`}
                    onClick={() => setSoundOn((value) => !value)}
                    aria-pressed={soundOn}
                  >
                    {soundOn ? "Buzzer ligado" : "Buzzer mudo"}
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn ${alerting ? "btn-alert" : "btn-primary"}`}
                  disabled={!powered || booting}
                  onClick={sendPing}
                >
                  <Radio className="size-4" aria-hidden />
                  {alerting ? "Ping no ar" : "Disparar ping"}
                </button>
                <p className="text-sm text-muted">
                  No hardware o bipe sai no distintivo do parceiro. Aqui o GC9A01 e o buzzer deste
                  lado disparam juntos para você conferir o alerta.
                </p>
              </section>

              <section className="panel flex flex-col gap-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="kicker">QMC5883L · {compassLabel}</p>
                    <p className="num text-3xl">{formatDeg(heading)}</p>
                  </div>
                  <button type="button" className="btn" onClick={() => void enableCompass()}>
                    <Compass className="size-4" aria-hidden />
                    Usar bússola
                  </button>
                </div>
                <label className="flex flex-col gap-1">
                  <span className="kicker">Proa manual — 0° é o norte, sentido horário</span>
                  <input
                    className="dial"
                    type="range"
                    min={0}
                    max={359}
                    value={Math.round(heading) % 360}
                    aria-label="Proa do distintivo em graus"
                    onChange={(event) => useManualHeading(Number(event.target.value))}
                  />
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    ["N", 0],
                    ["L", 90],
                    ["S", 180],
                    ["O", 270],
                  ].map(([label, deg]) => (
                    <button
                      key={label}
                      type="button"
                      className="btn"
                      onClick={() => useManualHeading(Number(deg))}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <p className="font-mono text-sm text-muted">
                  seta = ({formatDeg(azimuth)} − {formatDeg(heading)}) mod 360 = {formatDeg(relative)}
                </p>
              </section>

              <section className="panel flex flex-col gap-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="kicker">Plotador lat/lon</p>
                  <p className="font-mono text-sm text-muted">arraste EN-01 ou EN-02</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className={`btn ${moveTarget === "me" ? "btn-on" : ""}`}
                    onClick={() => setMoveTarget("me")}
                  >
                    Mover eu
                  </button>
                  <button
                    type="button"
                    className={`btn ${moveTarget === "partner" ? "btn-on" : ""}`}
                    onClick={() => setMoveTarget("partner")}
                  >
                    Mover alvo
                  </button>
                </div>
                <FieldPlot
                  me={me}
                  partner={partner}
                  meId={meId}
                  moveTarget={moveTarget}
                  onMove={(who, next) => (who === "me" ? setMe(next) : setPartner(next))}
                />
                <div className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1">
                  {PLACES.map((place) => (
                    <button
                      key={place.id}
                      type="button"
                      className={`chip ${near(partner, place) ? "chip-on" : ""}`}
                      onClick={() => setPartner({ lat: place.lat, lon: place.lon })}
                    >
                      {place.name}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted">
                  Os pontos do Rio são referência. O chip marca o alvo. O GPS, quando permitido,
                  move só a sua posição.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <CoordField
                    label="Minha lat"
                    kind="lat"
                    value={me.lat}
                    onCommit={(lat) => setMe({ ...me, lat })}
                  />
                  <CoordField
                    label="Minha lon"
                    kind="lon"
                    value={me.lon}
                    onCommit={(lon) => setMe({ ...me, lon })}
                  />
                  <CoordField
                    label="Alvo lat"
                    kind="lat"
                    value={partner.lat}
                    onCommit={(lat) => setPartner({ ...partner, lat })}
                  />
                  <CoordField
                    label="Alvo lon"
                    kind="lon"
                    value={partner.lon}
                    onCommit={(lon) => setPartner({ ...partner, lon })}
                  />
                </div>
              </section>

              <section className="panel flex flex-col gap-3 p-4">
                <div className="flex items-center gap-2">
                  <Bluetooth className="size-4 text-primary" aria-hidden />
                  <p className="kicker">Pacote BLE</p>
                </div>
                <p className="break-all font-mono text-sm text-primary">{packet}</p>
                <p className="text-sm text-muted">MINHA_LAT, MINHA_LON, ALVO_LAT, ALVO_LON, PING</p>
                <button type="button" className="btn" onClick={() => void copyPacket()}>
                  {copied ? "Copiado" : "Copiar pacote"}
                </button>
              </section>
            </div>
          </div>
        ) : null}

        {tab === "dossier" ? (
          <div role="tabpanel" aria-label="Dossiê">
            <DossierView />
          </div>
        ) : null}

        {tab === "bench" ? (
          <div role="tabpanel" aria-label="Bancada">
            <BenchView />
          </div>
        ) : null}
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-surface md:hidden"
        role="tablist"
        aria-label="Seções"
      >
        <button type="button" role="tab" className="tab" aria-selected={tab === "op"} onClick={() => setTab("op")}>
          <Crosshair className="size-4" aria-hidden />
          Operação
        </button>
        <button
          type="button"
          role="tab"
          className="tab"
          aria-selected={tab === "dossier"}
          onClick={() => setTab("dossier")}
        >
          <Cpu className="size-4" aria-hidden />
          Dossiê
        </button>
        <button
          type="button"
          role="tab"
          className="tab"
          aria-selected={tab === "bench"}
          onClick={() => setTab("bench")}
        >
          <Wrench className="size-4" aria-hidden />
          Bancada
        </button>
      </nav>
    </main>
  );
}

function Stat({ label, value, alert = false }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className="panel px-2 py-3 text-center">
      <p className="kicker">{label}</p>
      <p className={`num mt-1 text-xl ${alert ? "num-alert" : ""}`}>{value}</p>
    </div>
  );
}

function TabButton({
  id,
  current,
  label,
  onSelect,
}: {
  id: Tab;
  current: Tab;
  label: string;
  onSelect: (tab: Tab) => void;
}) {
  const selected = current === id;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      className={`btn ${selected ? "btn-on" : ""}`}
      onClick={() => onSelect(id)}
    >
      {label}
    </button>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 48 48" className="size-12 shrink-0 text-primary" aria-hidden>
      <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
      <path d="M24 4v7M24 37v7M4 24h7M37 24h7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 14l5 10H19z" fill="currentColor" />
    </svg>
  );
}
