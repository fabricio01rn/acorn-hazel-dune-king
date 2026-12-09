import { BENCH_TOOLS, FILES, FLOW, PARTS, PRINT_TOOLS } from "@/data/dossier";

export function DossierView() {
  return (
    <div className="flex flex-col gap-5">
      <section className="panel p-5">
        <p className="kicker">Arquitetura</p>
        <h2 className="mt-1 font-display text-2xl">Dois distintivos, um alvo</h2>
        <p className="mt-2 text-muted">
          Cada distintivo é um rastreador direcional. O celular publica o GPS, o Firebase troca as
          coordenadas e o BLE entrega o pacote ao ESP32-C3. A seta na tela redonda aponta para o
          parceiro no mundo real, não para o norte do mapa.
        </p>
        <ol className="mt-4 flex flex-col gap-3">
          {FLOW.map((step) => (
            <li key={step.n} className="flex gap-3 rounded-2xl border border-border bg-bg p-4">
              <span className="num text-xl">{step.n}</span>
              <div>
                <p className="font-display text-lg font-bold">{step.title}</p>
                <p className="text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel p-5">
        <p className="kicker">Por distintivo</p>
        <h2 className="mt-1 font-display text-2xl">Componentes</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {PARTS.map((part) => (
            <li key={part.id} className="rounded-2xl border border-border bg-bg p-4">
              <p className="kicker">{part.name}</p>
              <p className="font-display text-xl font-bold text-primary">{part.model}</p>
              <p className="mt-1 font-mono text-sm text-muted">{part.specs}</p>
              <p className="mt-2">{part.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel p-5">
        <p className="kicker">Autonomia</p>
        <h2 className="mt-1 font-display text-2xl">3,5 a 4,5 horas</h2>
        <p className="mt-2 text-muted">
          LiPo de 500 mAh com o conjunto em 110 a 130 mA — ESP32-C3 em BLE, tela IPS 1,28" e
          bússola. Na bancada dá para variar a corrente e ver a conta.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="panel p-5">
          <p className="kicker">Bancada</p>
          <h2 className="mt-1 font-display text-2xl">Solda</h2>
          <ul className="mt-3 flex flex-col gap-2 text-muted">
            {BENCH_TOOLS.map((tool) => (
              <li key={tool} className="border-t border-border pt-2">
                {tool}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-5">
          <p className="kicker">Ender 3 V3 SE</p>
          <h2 className="mt-1 font-display text-2xl">Impressão</h2>
          <ul className="mt-3 flex flex-col gap-2 text-muted">
            {PRINT_TOOLS.map((tool) => (
              <li key={tool} className="border-t border-border pt-2">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel p-5">
        <p className="kicker">Arquivos do projeto</p>
        <h2 className="mt-1 font-display text-2xl">Firmware, app e STL</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {FILES.map((group) => (
            <div key={group.group}>
              <p className="font-display text-lg font-bold">{group.group}</p>
              <ul className="mt-2 flex flex-col gap-2 text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
