import { useState } from "react";
import { CAL_STEPS, NETS } from "@/data/dossier";

export function BenchView() {
  const [milliamps, setMilliamps] = useState(120);
  const hours = 500 / milliamps;

  return (
    <div className="flex flex-col gap-5">
      <section className="panel p-5">
        <p className="kicker">500 mAh</p>
        <h2 className="mt-1 font-display text-2xl">Conta da carga</h2>
        <p className="mt-2 text-muted">
          O dossiê estima 110 a 130 mA no conjunto. A autonomia é capacidade dividida pela corrente,
          sem contar o corte do BMS.
        </p>
        <label className="mt-4 flex flex-col gap-2">
          <span className="kicker">Corrente média · {milliamps} mA</span>
          <input
            className="dial"
            type="range"
            min={80}
            max={180}
            step={5}
            value={milliamps}
            aria-valuemin={80}
            aria-valuemax={180}
            aria-valuenow={milliamps}
            aria-label="Corrente média em miliampères"
            onChange={(event) => setMilliamps(Number(event.target.value))}
          />
        </label>
        <p className="num mt-3 text-4xl">
          {hours.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} h
        </p>
        <p className="text-muted">
          Em 110 mA dá cerca de 4,5 h. Em 130 mA, cerca de 3,8 h. A faixa do dossiê fecha.
        </p>
      </section>

      <section className="panel p-5">
        <p className="kicker">Netlist</p>
        <h2 className="mt-1 font-display text-2xl">O que já está definido</h2>
        <p className="mt-2 text-muted">
          GPIO 8 e 9 saem do sketch de calibração. Os pinos SPI do GC9A01 ficam no firmware
          definitivo — esta lista não inventa número de pino.
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {NETS.map((net) => (
            <li key={net.from} className="rounded-2xl border border-border bg-bg p-4">
              <p className="font-display text-lg font-bold">{net.from}</p>
              <p className="num text-base">{net.to}</p>
              <p className="text-muted">{net.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel p-5">
        <p className="kicker">QMC5883L</p>
        <h2 className="mt-1 font-display text-2xl">Calibração da bússola</h2>
        <ol className="mt-4 flex flex-col gap-3">
          {CAL_STEPS.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="num">{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
