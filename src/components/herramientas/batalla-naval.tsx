import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { DANI_STAR_D } from "@/components/home/brand/dani-star";
import { colocarBarcos, resolverIteracion, type ResultadoDisparo } from "@/lib/batalla-naval";
import { cn } from "@/lib/utils";

/**
 * Batalla Naval Ágil: réplica de la mecánica del juego de taller "Agile
 * Battleship", construida con los módulos reales del sitio: card-marca
 * con grano para tarjetas, tablero, leyenda y modales; CTAs menta como
 * los de la home; banner con el degradado de transición del CTA final.
 * Sin backend: todo vive en el estado del navegador. Lo económico y la
 * flota se configuran en BATALLA_CONFIG.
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
type Resultado = ResultadoDisparo;

/** Ámbar neutro: no coincide con ningún color de barco. */
const IMPACTO_FONDO = "#C46A2B";

const COLUMNAS_LETRAS = "ABCDEFGHIJ".slice(0, BATALLA_CONFIG.columnas).split("");
const nf = new Intl.NumberFormat("es-CO");
const dinero = (n: number) => `US$ ${nf.format(n)}`;
const coord = (idx: number) =>
  `${COLUMNAS_LETRAS[idx % BATALLA_CONFIG.columnas]}${Math.floor(idx / BATALLA_CONFIG.columnas) + 1}`;

function flotaAlAzar(): Barco[] {
  const puestos = colocarBarcos(BATALLA_CONFIG.barcos);
  return BATALLA_CONFIG.barcos.map((b) => {
    const hallado = puestos.find((p) => p.id === b.id);
    return { ...b, posiciones: hallado?.posiciones ?? [] };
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

function MarcaAgua() {
  return (
    <svg viewBox="0 0 20 20" className="h-2/5 w-2/5" aria-hidden>
      <path
        d="M4 4 L16 16 M16 4 L4 16"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* CTAs con el estilo de los del sitio (banda de cierre y CTA final). */
const CTA_PRINCIPAL =
  "group inline-flex items-center gap-3 rounded-xl bg-brand-mint px-8 py-4 text-sm font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-1 md:text-base";
const CTA_SECUNDARIO =
  "inline-flex items-center rounded-xl border border-primary px-7 py-3.5 text-sm font-bold tracking-[0.12em] text-primary uppercase transition-colors hover:bg-primary/10 md:text-base";

const MUESTRA =
  "flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border md:h-8 md:w-8";

/** Leyenda compacta de los cuatro estados posibles de una celda. */
function LeyendaEstados() {
  const items = [
    {
      nombre: "Agua",
      muestra: (
        <span
          className={cn(
            MUESTRA,
            "border-brand-violet/10 bg-brand-lavender/20 text-brand-violet/70",
          )}
        >
          <MarcaAgua />
        </span>
      ),
    },
    {
      nombre: "Impacto 🔥",
      muestra: (
        <span
          className={cn(MUESTRA, "text-sm")}
          style={{ backgroundColor: IMPACTO_FONDO, borderColor: "rgb(46 41 78 / 0.25)" }}
        >
          🔥
        </span>
      ),
    },
    {
      nombre: "Hundido",
      muestra: (
        <span
          className={cn(MUESTRA, "grain border-2 border-brand-ink")}
          style={{ backgroundColor: "#347356" }}
        >
          <CeldaMarca tinta="#F2F2F2" rellena />
        </span>
      ),
    },
    {
      nombre: "Seleccionado",
      muestra: (
        <span className={cn(MUESTRA, "border-brand-violet/40 bg-brand-mint")}>
          <span className="h-2 w-2 rounded-full bg-brand-ink" />
        </span>
      ),
    },
    {
      nombre: "Barco revelado",
      muestra: (
        <span
          aria-hidden
          className={MUESTRA}
          style={{ backgroundColor: "#9084DA", borderColor: "rgb(46 41 78 / 0.25)" }}
        />
      ),
    },
  ];
  return (
    <ul aria-label="Leyenda de estados" className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5">
      {items.map((it) => (
        <li
          key={it.nombre}
          className="flex items-center gap-2.5 text-sm font-semibold md:text-base"
        >
          {it.muestra}
          {it.nombre}
        </li>
      ))}
    </ul>
  );
}

export function BatallaNaval() {
  const [barcos, setBarcos] = useState<Barco[] | null>(null);
  const [disparos, setDisparos] = useState<Map<number, Resultado>>(new Map());
  const [cola, setCola] = useState<number[]>([]);
  const [balance, setBalance] = useState(BATALLA_CONFIG.balanceInicial);
  const [historial, setHistorial] = useState<number[]>([BATALLA_CONFIG.balanceInicial]);
  const [porIteracion, setPorIteracion] = useState(BATALLA_CONFIG.disparosPorIteracionInicial);
  const [evento, setEvento] = useState<string | null>(null);
  const [instrucciones, setInstrucciones] = useState(false);
  const [confirmarReinicio, setConfirmarReinicio] = useState(false);

  // La flota se coloca solo en el cliente (el HTML inicial coincide siempre).
  useEffect(() => setBarcos(flotaAlAzar()), []);

  useEffect(() => {
    if (!instrucciones && !confirmarReinicio) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInstrucciones(false);
        setConfirmarReinicio(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [instrucciones, confirmarReinicio]);

  const disparados = disparos.size;
  const restantes = BATALLA_CONFIG.disparosTotales - disparados - cola.length;
  const finJuego = disparados >= BATALLA_CONFIG.disparosTotales && cola.length === 0;
  const cupoIteracion = Math.min(porIteracion, BATALLA_CONFIG.disparosTotales - disparados);
  const restoIteracion = Math.max(0, cupoIteracion - cola.length);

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
    setBarcos(flotaAlAzar());
    setDisparos(new Map());
    setCola([]);
    setBalance(BATALLA_CONFIG.balanceInicial);
    setHistorial([BATALLA_CONFIG.balanceInicial]);
    setEvento(null);
    setConfirmarReinicio(false);
  };

  /** Con partida en curso pide confirmación; al inicio o al final reinicia directo. */
  const pedirNuevoJuego = () => {
    if ((disparados > 0 || cola.length > 0) && !finJuego) setConfirmarReinicio(true);
    else nuevoJuego();
  };

  const cerrarIteracion = (lote: number[]) => {
    if (!barcos || lote.length === 0) return;
    const res = resolverIteracion({
      cola: lote,
      barcos,
      disparos,
      balance,
      costo: BATALLA_CONFIG.costoDisparo,
      recompensas: BATALLA_CONFIG.recompensas,
      premio: dinero,
    });
    setDisparos(res.disparos);
    setCola([]);
    setBalance(res.balance);
    setHistorial((h) => [...h, ...res.historial]);
    setEvento(res.texto);
  };

  const disparar = (idx: number) => {
    if (finJuego || disparos.has(idx) || cola.includes(idx) || !barcos) return;
    const siguiente = [...cola, idx];
    const cupo = Math.min(porIteracion, BATALLA_CONFIG.disparosTotales - disparos.size);
    if (siguiente.length >= cupo) cerrarIteracion(siguiente);
    else setCola(siguiente);
  };

  const cambiarPorIteracion = (crudo: number) => {
    const v = Math.min(BATALLA_CONFIG.disparosPorIteracionMax, Math.max(1, Math.round(crudo)));
    setPorIteracion(v);
    const cupo = Math.min(v, BATALLA_CONFIG.disparosTotales - disparos.size);
    if (cola.length > 0 && cola.length >= cupo) cerrarIteracion(cola);
  };

  const delta = balance - BATALLA_CONFIG.balanceInicial;
  const mensajeFin =
    delta > 0
      ? `Terminaste con ${dinero(balance)}: ganaste ${dinero(delta)}.`
      : delta === 0
        ? `Terminaste con ${dinero(balance)}: mantuviste tu dinero.`
        : `Terminaste con ${dinero(balance)}: perdiste ${dinero(-delta)}.`;

  const kpis = [
    {
      etiqueta: "Total de disparos restantes",
      valor: String(restantes),
      principal: true,
      inactivo: false,
    },
    {
      etiqueta: "Disparos restantes en la iteración",
      valor: finJuego ? "0" : String(restoIteracion),
      principal: false,
      inactivo: finJuego,
    },
    { etiqueta: "Balance", valor: dinero(balance), principal: true, inactivo: false },
  ];

  return (
    <div className="relative z-20">
      {/* Controles de partida. */}
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-3 text-base font-semibold md:text-lg">
          Disparos por iteración:
          <input
            type="number"
            min={1}
            max={BATALLA_CONFIG.disparosPorIteracionMax}
            value={porIteracion}
            onChange={(e) => {
              const v = Math.round(Number(e.target.value));
              if (Number.isFinite(v)) cambiarPorIteracion(v);
            }}
            className="w-24 rounded-lg border border-primary/35 bg-brand-paper px-3 py-2.5 text-center font-titulo text-lg tabular-nums"
          />
        </label>
        <button type="button" onClick={pedirNuevoJuego} className={CTA_PRINCIPAL}>
          Empezar un juego nuevo
          <span
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-1.5"
          >
            →
          </span>
        </button>
        <button type="button" onClick={() => setInstrucciones(true)} className={CTA_SECUNDARIO}>
          Instrucciones
        </button>
      </div>

      {/* Banner de fin de juego: el degradado de transición del CTA final. */}
      {finJuego ? (
        <div
          role="status"
          className="grain gradient-estado mt-8 flex flex-wrap items-center gap-5 rounded-2xl p-6 text-brand-paper md:p-10"
        >
          <svg viewBox="-50 -50 100 100" className="h-14 w-14 shrink-0" aria-hidden>
            <path d={DANI_STAR_D} fill="#F2F2F2" />
          </svg>
          <div>
            <p className="font-titulo text-3xl md:text-4xl">¡Juego finalizado!</p>
            <p className="mt-2 text-lg font-medium text-brand-paper/90 md:text-xl">{mensajeFin}</p>
          </div>
        </div>
      ) : null}

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        {/* Panel: estadísticas y gráfica. */}
        <div className="order-2 min-w-0 lg:order-1">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {kpis.map((s, i) => (
              <div
                key={s.etiqueta}
                className={cn(
                  "card-marca grain rounded-2xl p-5 md:p-6",
                  i === 2 && "col-span-2 md:col-span-1",
                  s.inactivo && "opacity-55",
                )}
              >
                <p className="eyebrow">{s.etiqueta}</p>
                <p
                  className={cn(
                    "font-titulo mt-3 tabular-nums",
                    s.principal ? "text-3xl md:text-4xl" : "text-xl text-brand-violet md:text-2xl",
                  )}
                >
                  {s.valor}
                </p>
              </div>
            ))}
          </div>
          {delta !== 0 || disparados > 0 ? (
            <p
              aria-live="polite"
              className={cn(
                "mt-4 text-base font-semibold tabular-nums md:text-lg",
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
        <div className="order-1 min-w-0 lg:order-2">
          <div className="card-marca grain rounded-2xl p-3 md:p-5">
            <div className="relative">
              <div className="overflow-x-auto md:overflow-x-visible">
                <div
                  className="grid min-w-[500px] gap-1 md:min-w-0"
                  style={{
                    gridTemplateColumns: `auto repeat(${BATALLA_CONFIG.columnas}, 1fr)`,
                  }}
                >
                  <span aria-hidden />
                  {COLUMNAS_LETRAS.map((l) => (
                    <span
                      key={l}
                      aria-hidden
                      className="flex items-center justify-center text-sm font-bold text-brand-violet md:text-base"
                    >
                      {l}
                    </span>
                  ))}
                  {Array.from({ length: BATALLA_CONFIG.filas }, (_, f) => (
                    <FilaTablero
                      key={f}
                      fila={f}
                      disparos={disparos}
                      cola={cola}
                      barcoEn={barcoEn}
                      hundidos={hundidos}
                      finJuego={finJuego}
                      onDisparar={disparar}
                    />
                  ))}
                </div>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#eae6f6] to-transparent md:hidden"
              />
            </div>
            <p className="mt-2 text-xs font-semibold text-muted-foreground md:hidden">
              Desliza el tablero para ver todas las columnas.
            </p>
          </div>
          <p
            aria-live="polite"
            className="mt-4 min-h-7 text-base font-semibold text-brand-violet md:text-lg"
          >
            {evento ??
              "Toca celdas para armar la iteración. El resultado se revela al completarla."}
          </p>

          {/* Leyenda: estados y flota, en módulo de marca. */}
          <div className="card-marca grain mt-5 rounded-2xl p-5 md:p-6">
            <p className="eyebrow">Estados</p>
            <LeyendaEstados />
            <p className="eyebrow mt-6">Flota</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5">
              {BATALLA_CONFIG.barcos.map((b) => (
                <li
                  key={b.id}
                  className="flex items-center gap-2.5 text-sm font-semibold md:text-base"
                >
                  <span
                    aria-hidden
                    className="inline-block h-4 w-4 rounded-[2px]"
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
          <div className="grain card-marca max-h-[85svh] w-full max-w-xl overflow-y-auto rounded-2xl p-8">
            <h2 className="font-titulo text-3xl">Instrucciones</h2>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-base leading-relaxed md:text-lg">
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
                Eliges cuántos disparos van en cada iteración. Mientras eliges, las celdas quedan
                marcadas y no se revela agua, impacto ni hundido. Al completar la iteración se
                resuelven todos juntos: el balance y la gráfica también.
              </li>
              <li>
                El agua se marca con X. El impacto muestra un fueguito 🔥, igual en todos los
                barcos. Solo al hundirse — al cierre de esa iteración — la celda toma el color del
                barco.
              </li>
              <li>Al quedarte sin disparos se revelan los barcos que quedaron a flote.</li>
            </ul>
            <button
              type="button"
              onClick={() => setInstrucciones(false)}
              className={cn(CTA_PRINCIPAL, "mt-7")}
            >
              Cerrar
            </button>
          </div>
        </div>
      ) : null}

      {/* Confirmación de reinicio con partida en curso. */}
      {confirmarReinicio ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar juego nuevo"
          className="fixed inset-0 z-50 grid place-items-center bg-brand-ink/60 p-5"
          onClick={(e) => e.target === e.currentTarget && setConfirmarReinicio(false)}
        >
          <div className="grain card-marca w-full max-w-md rounded-2xl p-8">
            <h2 className="font-titulo text-2xl md:text-3xl">¿Empezar un juego nuevo?</h2>
            <p className="mt-3 text-base leading-relaxed md:text-lg">
              Perderás el progreso de esta partida: quedan {restantes} disparos y tu balance es{" "}
              {dinero(balance)}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={nuevoJuego} className={CTA_PRINCIPAL}>
                Sí, empezar de nuevo
              </button>
              <button
                type="button"
                onClick={() => setConfirmarReinicio(false)}
                className={CTA_SECUNDARIO}
              >
                Seguir jugando
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FilaTablero({
  fila,
  disparos,
  cola,
  barcoEn,
  hundidos,
  finJuego,
  onDisparar,
}: {
  fila: number;
  disparos: Map<number, Resultado>;
  cola: number[];
  barcoEn: Map<number, Barco>;
  hundidos: Set<string>;
  finJuego: boolean;
  onDisparar: (idx: number) => void;
}) {
  return (
    <>
      <span
        aria-hidden
        className="flex items-center justify-center pr-1 text-sm font-bold text-brand-violet md:text-base"
      >
        {fila + 1}
      </span>
      {Array.from({ length: BATALLA_CONFIG.columnas }, (_, c) => {
        const idx = fila * BATALLA_CONFIG.columnas + c;
        const resultado = disparos.get(idx);
        const enCola = cola.includes(idx);
        const barco = barcoEn.get(idx);
        const hundido = barco ? hundidos.has(barco.id) : false;
        const revelado = finJuego && !resultado && barco;

        let contenido = null;
        let estilo: CSSProperties = {};
        let clase =
          "flex aspect-square items-center justify-center rounded-[2px] border transition-colors duration-200";

        let aria = `Disparar en ${coord(idx)}`;
        if (enCola && !resultado) {
          clase += " border-brand-violet/40 bg-brand-mint";
          contenido = <span aria-hidden className="h-2 w-2 rounded-full bg-brand-ink" />;
          aria = `Seleccionado en ${coord(idx)}`;
        } else if (resultado === "agua") {
          clase += " border-brand-violet/10 bg-brand-lavender/20 text-brand-violet/70";
          contenido = <MarcaAgua />;
          aria = `Agua en ${coord(idx)}`;
        } else if (barco && resultado === "impacto" && !hundido) {
          estilo = { backgroundColor: IMPACTO_FONDO, borderColor: "rgb(46 41 78 / 0.25)" };
          contenido = (
            <span aria-hidden className="text-[clamp(0.85rem,2.4vw,1.15rem)] leading-none">
              🔥
            </span>
          );
          aria = `Impacto en ${coord(idx)}`;
        } else if (barco && (hundido || revelado)) {
          estilo = hundido
            ? { backgroundColor: barco.color, borderColor: "#2E294E", borderWidth: 2 }
            : { backgroundColor: barco.color, borderColor: "rgb(46 41 78 / 0.25)" };
          if (hundido) {
            contenido = <CeldaMarca tinta={barco.tinta} rellena />;
            clase += " grain";
            aria = `${barco.nombre} hundido en ${coord(idx)}`;
          }
        } else {
          clase += finJuego
            ? " border-brand-violet/10 bg-brand-paper/50"
            : " border-brand-violet/15 bg-brand-paper/70 hover:border-brand-violet/50 hover:bg-brand-mint";
        }

        return (
          <button
            key={idx}
            type="button"
            aria-label={aria}
            disabled={Boolean(resultado) || enCola || finJuego}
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
 * marcadas con líneas verticales punteadas y eje Y en dinero. */
function GraficaBalance({
  historial,
  porIteracion,
}: {
  historial: number[];
  porIteracion: number;
}) {
  const W = 560;
  const H = 240;
  const PAD = { l: 84, r: 12, t: 20, b: 26 };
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

  // Ticks del eje Y en dinero, redondeados a múltiplos de 50.000.
  const paso = 50_000;
  const yMin = Math.ceil(min / paso) * paso;
  const yMax = Math.floor(max / paso) * paso;
  const salto = Math.max(paso, Math.round((yMax - yMin) / 3 / paso) * paso);
  const ticks: number[] = [];
  for (let v = yMin; v <= yMax; v += salto) ticks.push(v);

  const ultimoValor = historial[historial.length - 1] ?? 0;

  return (
    <div className="card-marca grain mt-6 rounded-2xl p-5 md:p-8">
      <p className="eyebrow">Tabla de ganancias / pérdidas</p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label="Balance por disparo"
      >
        <defs>
          <linearGradient id="bal-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D1F1AE" stopOpacity="0.9" />
            <stop offset="1" stopColor="#D1F1AE" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        {/* Eje Y: guías horizontales y valores en dinero. */}
        {ticks.map((v) => (
          <g key={v}>
            <line
              x1={x(0)}
              x2={x(total)}
              y1={y(v)}
              y2={y(v)}
              stroke="#60568B"
              strokeOpacity="0.14"
            />
            <text
              x={PAD.l - 8}
              y={y(v) + 4}
              textAnchor="end"
              fontSize="11.5"
              fill="#60568B"
              fontWeight="600"
            >
              {dinero(v)}
            </text>
          </g>
        ))}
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
              fontSize="12"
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
          cy={y(ultimoValor)}
          r="4.5"
          fill="#347356"
          stroke="#F2F2F2"
          strokeWidth="1.6"
        />
        <text
          x={x(historial.length - 1) - 8}
          y={y(ultimoValor) - 10}
          textAnchor="end"
          fontSize="12.5"
          fontWeight="700"
          fill="#2E294E"
          stroke="#F2F2F2"
          strokeWidth="3.5"
          paintOrder="stroke"
        >
          {dinero(ultimoValor)}
        </text>
        <text
          x={x(total)}
          y={y(BATALLA_CONFIG.balanceInicial) - 6}
          textAnchor="end"
          fontSize="11.5"
          fill="#60568B"
          fontWeight="600"
        >
          Capital inicial {dinero(BATALLA_CONFIG.balanceInicial)}
        </text>
      </svg>
    </div>
  );
}
