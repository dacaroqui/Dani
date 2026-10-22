import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { DANI_STAR_D } from "@/components/home/brand/dani-star";
import { cn } from "@/lib/utils";

/**
 * Batalla Naval Ágil: réplica de la mecánica del juego de taller "Agile
 * Battleship", con el sistema visual del sitio (paleta, degradado con
 * grano, módulos, estrella partida). Sin backend: todo vive en el estado
 * del navegador. Todo lo económico y la flota son configurables en
 * BATALLA_CONFIG.
 */
export const BATALLA_CONFIG = {
  filas: 10,
  columnas: 10,
  disparosTotales: 40,
  balanceInicial: 400_000,
  costoDisparo: 10_000,
  disparosPorIteracionInicial: 5,
  disparosPorIteracionMax: 40,
  /** Recompensa al hundir, por tamaño del barco en celdas. */
  recompensas: { 2: 80_000, 3: 150_000, 4: 240_000, 5: 350_000 } as Record<number, number>,
  barcos: [
    { id: "portaaviones", nombre: "Portaaviones", celdas: 5, color: "#347356", tinta: "#F2F2F2" },
    { id: "acorazado", nombre: "Acorazado", celdas: 4, color: "#60568B", tinta: "#F2F2F2" },
    { id: "fragata", nombre: "Fragata", celdas: 3, color: "#9084DA", tinta: "#F2F2F2" },
    { id: "submarino", nombre: "Submarino", celdas: 3, color: "#D1F1AE", tinta: "#2E294E" },
    { id: "lancha", nombre: "Lancha", celdas: 2, color: "#2E294E", tinta: "#F2F2F2" },
  ],
};

type BarcoConfig = (typeof BATALLA_CONFIG.barcos)[number];
type Barco = BarcoConfig & { posiciones: number[] };
type Resultado = "agua" | "impacto";

const COLUMNAS_LETRAS = "ABCDEFGHIJ".slice(0, BATALLA_CONFIG.columnas).split("");
const nf = new Intl.NumberFormat("es-CO");
const dinero = (n: number) => `US$ ${nf.format(n)}`;
const coord = (idx: number) =>
  `${COLUMNAS_LETRAS[idx % BATALLA_CONFIG.columnas]}${Math.floor(idx / BATALLA_CONFIG.columnas) + 1}`;

/** Coloca la flota al azar: horizontal o vertical, sin solaparse. */
function colocarBarcos(): Barco[] {
  const { filas, columnas, barcos } = BATALLA_CONFIG;
  const ocupadas = new Set<number>();
  return [...barcos]
    .sort((a, b) => b.celdas - a.celdas)
    .map((b) => {
      for (let intento = 0; intento < 400; intento++) {
        const horizontal = Math.random() < 0.5;
        const maxF = horizontal ? filas : filas - b.celdas + 1;
        const maxC = horizontal ? columnas - b.celdas + 1 : columnas;
        const f = Math.floor(Math.random() * maxF);
        const c = Math.floor(Math.random() * maxC);
        const posiciones = Array.from({ length: b.celdas }, (_, i) =>
          horizontal ? f * columnas + c + i : (f + i) * columnas + c,
        );
        if (posiciones.some((p) => ocupadas.has(p))) continue;
        posiciones.forEach((p) => ocupadas.add(p));
        return { ...b, posiciones };
      }
      return { ...b, posiciones: [] };
    });
}

function CeldaMarca({ tinta, rellena }: { tinta: string; rellena: boolean }) {
  return (
    <svg viewBox="-50 -50 100 100" className="h-3/5 w-3/5" aria-hidden>
      <path
        d={DANI_STAR_D}
        fill={rellena ? tinta : "none"}
        stroke={tinta}
        strokeWidth={rellena ? 0 : 10}
      />
    </svg>
  );
}

export function BatallaNaval() {
  const [barcos, setBarcos] = useState<Barco[] | null>(null);
  const [disparos, setDisparos] = useState<Map<number, Resultado>>(new Map());
  const [restantes, setRestantes] = useState(BATALLA_CONFIG.disparosTotales);
  const [balance, setBalance] = useState(BATALLA_CONFIG.balanceInicial);
  const [historial, setHistorial] = useState<number[]>([BATALLA_CONFIG.balanceInicial]);
  const [porIteracion, setPorIteracion] = useState(BATALLA_CONFIG.disparosPorIteracionInicial);
  const [evento, setEvento] = useState<string | null>(null);
  const [instrucciones, setInstrucciones] = useState(false);

  // La flota se coloca solo en el cliente (el HTML inicial coincide siempre).
  useEffect(() => setBarcos(colocarBarcos()), []);

  useEffect(() => {
    if (!instrucciones) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setInstrucciones(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [instrucciones]);

  const disparados = BATALLA_CONFIG.disparosTotales - restantes;
  const finJuego = restantes === 0;
  const restoIteracion =
    disparados % porIteracion === 0 ? porIteracion : porIteracion - (disparados % porIteracion);

  const barcoEn = useMemo(() => {
    const mapa = new Map<number, Barco>();
    for (const b of barcos ?? []) for (const p of b.posiciones) mapa.set(p, b);
    return mapa;
  }, [barcos]);

  const hundidos = useMemo(
    () =>
      new Set(
        (barcos ?? [])
          .filter((b) => b.posiciones.every((p) => disparos.get(p) === "impacto"))
          .map((b) => b.id),
      ),
    [barcos, disparos],
  );

  const nuevoJuego = () => {
    setBarcos(colocarBarcos());
    setDisparos(new Map());
    setRestantes(BATALLA_CONFIG.disparosTotales);
    setBalance(BATALLA_CONFIG.balanceInicial);
    setHistorial([BATALLA_CONFIG.balanceInicial]);
    setEvento(null);
  };

  const disparar = (idx: number) => {
    if (finJuego || disparos.has(idx) || !barcos) return;
    const barco = barcoEn.get(idx);
    const resultado: Resultado = barco ? "impacto" : "agua";
    const nuevos = new Map(disparos).set(idx, resultado);
    let nuevoBalance = balance - BATALLA_CONFIG.costoDisparo;
    let texto = barco ? `Impacto en ${coord(idx)}.` : `Agua en ${coord(idx)}.`;

    if (barco) {
      const completo = barco.posiciones.every((p) => nuevos.get(p) === "impacto");
      if (completo) {
        const premio = BATALLA_CONFIG.recompensas[barco.celdas] ?? 0;
        nuevoBalance += premio;
        texto = `¡${barco.nombre} hundido! +${dinero(premio)}`;
      }
    }

    setDisparos(nuevos);
    setRestantes((r) => r - 1);
    setBalance(nuevoBalance);
    setHistorial((h) => [...h, nuevoBalance]);
    setEvento(texto);
  };

  const delta = balance - BATALLA_CONFIG.balanceInicial;
  const mensajeFin =
    delta > 0
      ? `Terminaste con ${dinero(balance)}: ganaste ${dinero(delta)}.`
      : delta === 0
        ? `Terminaste con ${dinero(balance)}: mantuviste tu dinero.`
        : `Terminaste con ${dinero(balance)}: perdiste ${dinero(-delta)}.`;

  return (
    <div>
      {/* Controles de partida. */}
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-3 text-sm font-semibold">
          Disparos por iteración:
          <input
            type="number"
            min={1}
            max={BATALLA_CONFIG.disparosPorIteracionMax}
            value={porIteracion}
            onChange={(e) => {
              const v = Math.round(Number(e.target.value));
              if (Number.isFinite(v)) {
                setPorIteracion(Math.min(BATALLA_CONFIG.disparosPorIteracionMax, Math.max(1, v)));
              }
            }}
            className="w-20 rounded-lg border border-brand-violet/35 bg-white/70 px-3 py-2 text-center font-titulo text-base tabular-nums"
          />
        </label>
        <button
          type="button"
          onClick={nuevoJuego}
          className="grain rounded-xl bg-brand-green px-6 py-3 text-sm font-bold tracking-[0.12em] text-brand-paper uppercase transition-transform duration-200 hover:-translate-y-0.5"
        >
          Empezar un juego nuevo
        </button>
        <button
          type="button"
          onClick={() => setInstrucciones(true)}
          className="rounded-xl border border-brand-violet/45 px-6 py-3 text-sm font-bold tracking-[0.12em] text-brand-violet uppercase transition-colors hover:border-brand-violet hover:bg-brand-violet/10"
        >
          Instrucciones
        </button>
      </div>

      {/* Banner de fin de juego. */}
      {finJuego ? (
        <div
          role="status"
          className="grain gradient-estado mt-8 flex flex-wrap items-center gap-5 rounded-2xl p-6 text-brand-paper md:p-8"
        >
          <svg viewBox="-50 -50 100 100" className="h-11 w-11 shrink-0" aria-hidden>
            <path d={DANI_STAR_D} fill="#F2F2F2" />
          </svg>
          <div>
            <p className="font-titulo text-2xl md:text-3xl">¡Juego finalizado!</p>
            <p className="mt-1 text-base font-medium text-brand-paper/90 md:text-lg">
              {mensajeFin}
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        {/* Panel: estadísticas y gráfica. */}
        <div className="order-2 lg:order-1">
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {[
              { etiqueta: "Total de disparos restantes", valor: String(restantes) },
              { etiqueta: "Disparos restantes en la iteración", valor: String(restoIteracion) },
              { etiqueta: "Balance", valor: dinero(balance) },
            ].map((s) => (
              <div key={s.etiqueta} className="card-marca grain rounded-xl p-4 md:p-5">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-violet uppercase md:text-xs">
                  {s.etiqueta}
                </p>
                <p className="font-titulo mt-2 text-xl tabular-nums md:text-3xl">{s.valor}</p>
              </div>
            ))}
          </div>
          {delta !== 0 || disparados > 0 ? (
            <p
              aria-live="polite"
              className={cn(
                "mt-4 text-sm font-semibold tabular-nums",
                delta > 0
                  ? "text-brand-green"
                  : delta < 0
                    ? "text-brand-violet"
                    : "text-muted-foreground",
              )}
            >
              {delta > 0 ? `+${dinero(delta)} sobre el balance inicial` : null}
              {delta < 0 ? `−${dinero(-delta)} del balance inicial` : null}
              {delta === 0 ? "Balance igual al inicial" : null}
            </p>
          ) : null}

          <GraficaBalance historial={historial} porIteracion={porIteracion} />
        </div>

        {/* Tablero. */}
        <div className="order-1 lg:order-2">
          <div className="grain rounded-2xl border border-brand-violet/25 bg-[#e9e5f4] p-3 md:p-4">
            <div
              className="grid gap-1"
              style={{ gridTemplateColumns: `auto repeat(${BATALLA_CONFIG.columnas}, 1fr)` }}
            >
              <span aria-hidden />
              {COLUMNAS_LETRAS.map((l) => (
                <span
                  key={l}
                  aria-hidden
                  className="flex items-center justify-center text-xs font-bold text-brand-violet md:text-sm"
                >
                  {l}
                </span>
              ))}
              {Array.from({ length: BATALLA_CONFIG.filas }, (_, f) => (
                <FilaTablero
                  key={f}
                  fila={f}
                  disparos={disparos}
                  barcoEn={barcoEn}
                  hundidos={hundidos}
                  finJuego={finJuego}
                  onDisparar={disparar}
                />
              ))}
            </div>
          </div>
          <p aria-live="polite" className="mt-4 min-h-6 text-sm font-semibold text-brand-violet">
            {evento ?? "Toca una celda para disparar. Cada disparo cuesta US$ 10.000."}
          </p>
          {/* Flota: leyenda de colores. */}
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            {BATALLA_CONFIG.barcos.map((b) => (
              <li key={b.id} className="flex items-center gap-2 text-xs font-semibold md:text-sm">
                <span
                  aria-hidden
                  className="inline-block h-3 w-3 rounded-[3px]"
                  style={{ backgroundColor: b.color }}
                />
                {b.nombre} ({b.celdas})
                {hundidos.has(b.id) ? (
                  <span className="font-bold text-brand-green"> hundido</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Modal de instrucciones. */}
      {instrucciones ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instrucciones"
          className="fixed inset-0 z-50 grid place-items-center bg-brand-ink/60 p-5"
          onClick={(e) => e.target === e.currentTarget && setInstrucciones(false)}
        >
          <div className="grain card-marca max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-2xl p-8">
            <h2 className="font-titulo text-2xl">Instrucciones</h2>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed md:text-base">
              <li>El tablero es de 10 por 10: columnas A a J, filas 1 a 10.</li>
              <li>
                Tienes {BATALLA_CONFIG.disparosTotales} disparos. Cada disparo cuesta{" "}
                {dinero(BATALLA_CONFIG.costoDisparo)}, acierte o no.
              </li>
              <li>Tu balance inicial es {dinero(BATALLA_CONFIG.balanceInicial)}.</li>
              <li>Hay 5 barcos escondidos: de 5, 4, 3, 3 y 2 celdas.</li>
              <li>
                Al hundir un barco ganas según su tamaño: 2 celdas {dinero(80_000)}, 3 celdas{" "}
                {dinero(150_000)}, 4 celdas {dinero(240_000)}, 5 celdas {dinero(350_000)}.
              </li>
              <li>
                El agua se marca con X. El impacto muestra la estrella. Al hundirse, el barco toma
                su color completo.
              </li>
              <li>
                Los disparos por iteración son solo informativos: el contador se reinicia solo y
                marca la gráfica.
              </li>
              <li>Al quedarte sin disparos se revelan los barcos que quedaron a flote.</li>
            </ul>
            <button
              type="button"
              onClick={() => setInstrucciones(false)}
              className="mt-7 rounded-xl bg-brand-violet px-6 py-3 text-sm font-bold tracking-[0.12em] text-brand-paper uppercase"
            >
              Cerrar
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FilaTablero({
  fila,
  disparos,
  barcoEn,
  hundidos,
  finJuego,
  onDisparar,
}: {
  fila: number;
  disparos: Map<number, Resultado>;
  barcoEn: Map<number, Barco>;
  hundidos: Set<string>;
  finJuego: boolean;
  onDisparar: (idx: number) => void;
}) {
  return (
    <>
      <span
        aria-hidden
        className="flex items-center justify-center pr-1 text-xs font-bold text-brand-violet md:text-sm"
      >
        {fila + 1}
      </span>
      {Array.from({ length: BATALLA_CONFIG.columnas }, (_, c) => {
        const idx = fila * BATALLA_CONFIG.columnas + c;
        const resultado = disparos.get(idx);
        const barco = barcoEn.get(idx);
        const hundido = barco ? hundidos.has(barco.id) : false;
        const revelado = finJuego && !resultado && barco;

        let contenido = null;
        let estilo: CSSProperties = {};
        let clase =
          "flex aspect-square items-center justify-center rounded-[3px] border transition-colors duration-200";

        if (resultado === "agua") {
          clase += " border-brand-violet/15 bg-brand-paper/70 text-brand-violet/55";
          contenido = (
            <svg viewBox="0 0 20 20" className="h-2/5 w-2/5" aria-hidden>
              <path
                d="M4 4 L16 16 M16 4 L4 16"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          );
        } else if (barco && (resultado === "impacto" || revelado)) {
          estilo = { backgroundColor: barco.color, borderColor: "rgb(46 41 78 / 0.25)" };
          if (resultado === "impacto") {
            contenido = <CeldaMarca tinta={barco.tinta} rellena={hundido} />;
          }
        } else {
          clase += finJuego
            ? " border-brand-violet/15 bg-brand-paper/70"
            : " border-brand-violet/20 bg-white/60 hover:border-brand-violet/60 hover:bg-brand-mint/40";
        }

        return (
          <button
            key={idx}
            type="button"
            aria-label={`Disparar en ${coord(idx)}`}
            disabled={Boolean(resultado) || finJuego}
            onClick={() => onDisparar(idx)}
            className={clase}
            style={estilo}
          >
            {contenido}
          </button>
        );
      })}
    </>
  );
}

/** Gráfica de área: balance vs disparo (0 a 40), con las iteraciones
 * marcadas con líneas verticales punteadas. */
function GraficaBalance({
  historial,
  porIteracion,
}: {
  historial: number[];
  porIteracion: number;
}) {
  const W = 560;
  const H = 230;
  const PAD = { l: 12, r: 12, t: 18, b: 26 };
  const total = BATALLA_CONFIG.disparosTotales;

  const valores = [...historial, BATALLA_CONFIG.balanceInicial];
  let min = Math.min(...valores);
  let max = Math.max(...valores);
  if (min === max) {
    min -= BATALLA_CONFIG.costoDisparo;
    max += BATALLA_CONFIG.costoDisparo;
  }
  const margen = (max - min) * 0.12;
  min -= margen;
  max += margen;

  const x = (i: number) => PAD.l + (i / total) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + ((max - v) / (max - min)) * (H - PAD.t - PAD.b);

  const puntos = historial.map((v, i) => [x(i), y(v)] as const);
  const linea = puntos.map(([px, py], i) => `${i === 0 ? "M" : "L"} ${px} ${py}`).join(" ");
  const area = `${linea} L ${x(historial.length - 1)} ${y(min)} L ${x(0)} ${y(min)} Z`;

  const marcas: number[] = [];
  for (let k = porIteracion; k <= total; k += porIteracion) marcas.push(k);

  return (
    <div className="card-marca grain mt-6 rounded-xl p-4 md:p-6">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-violet uppercase md:text-xs">
        Tabla de ganancias / pérdidas
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label="Balance por disparo"
      >
        <defs>
          <linearGradient id="bal-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#A9D49C" stopOpacity="0.85" />
            <stop offset="1" stopColor="#D1F1AE" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {/* Balance inicial de referencia. */}
        <line
          x1={x(0)}
          x2={x(total)}
          y1={y(BATALLA_CONFIG.balanceInicial)}
          y2={y(BATALLA_CONFIG.balanceInicial)}
          stroke="#60568B"
          strokeOpacity="0.45"
          strokeDasharray="5 5"
        />
        {/* Iteraciones. */}
        {marcas.map((k) => (
          <g key={k}>
            <line
              x1={x(k)}
              x2={x(k)}
              y1={PAD.t}
              y2={H - PAD.b}
              stroke="#60568B"
              strokeOpacity="0.3"
              strokeDasharray="2 4"
            />
            <text
              x={x(k)}
              y={H - 8}
              textAnchor="middle"
              fontSize="11"
              fill="#60568B"
              fontWeight="600"
            >
              {k}
            </text>
          </g>
        ))}
        <path d={area} fill="url(#bal-area)" />
        <path
          d={linea}
          fill="none"
          stroke="#2E294E"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle
          cx={x(historial.length - 1)}
          cy={y(historial[historial.length - 1] ?? 0)}
          r="4"
          fill="#347356"
          stroke="#F2F2F2"
          strokeWidth="1.6"
        />
        <text
          x={x(0)}
          y={y(BATALLA_CONFIG.balanceInicial) - 6}
          fontSize="11"
          fill="#60568B"
          fontWeight="600"
        >
          {dinero(BATALLA_CONFIG.balanceInicial)}
        </text>
      </svg>
    </div>
  );
}
