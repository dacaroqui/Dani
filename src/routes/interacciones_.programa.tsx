import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { CardArt } from "@/components/site/card-art";
import { OutlineIcon, type OutlineIconName } from "@/components/site/outline-icon";
import { PreinscripcionForm } from "@/components/programa/preinscripcion-form";
import { cn } from "@/lib/utils";

const TITULO = "Programa Interacciones de Máximo Valor";
const DESCRIPCION =
  "Siete sesiones grupales sincrónicas desde el 15 de enero de 2027: mapas para entender las interacciones, simulaciones para practicar y estrategias de persuasión para actuar.";

export const Route = createFileRoute("/interacciones_/programa")({
  head: () => ({
    meta: [
      { title: `${TITULO} · Dani Jiménez` },
      { name: "description", content: DESCRIPCION },
    ],
  }),
  component: ProgramaPage,
});

const CARD = "rounded-2xl border-2 border-brand-violet/20 bg-white/70 p-6 md:p-8";
const SECCION = "relative z-20 mx-auto max-w-[1400px] px-5 md:px-10";
const H2 = "font-titulo mt-4 max-w-[22ch] text-[clamp(2rem,6vw,3.25rem)] leading-[1.05]";
const CTA_PRIMARIO =
  "group inline-flex items-center gap-4 rounded-xl bg-brand-mint px-8 py-4 text-sm font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 md:px-10 md:py-5 md:text-base";

const DATOS = [
  "Desde el 15 de enero de 2027",
  "7 sesiones grupales sincrónicas",
  "Cupo limitado",
  "Incluye acompañamiento",
];

const LLEGAS = [
  "Creencias desactualizadas sobre liderazgo y facilitación.",
  "Técnicas básicas sin criterio de uso.",
  "Un estilo de liderar basado en motivar, no en incomodar.",
  "Preguntas sobre cómo mejorar tus interacciones.",
  "Momentos exitosos, pero sin consciencia de qué pasó.",
];

const TE_VAS = [
  "Cómo interactuar con autoridad.",
  "Cómo estructurar interacciones de máximo valor.",
  "Cómo generar acuerdos que agreguen valor para todos.",
  "Cómo generar aprendizajes que permanezcan.",
  "Qué hacer para aprovechar al máximo las capacidades del equipo.",
];

const RUTA: { etapa: string; modulos: string; icon: OutlineIconName; temas: string[] }[] = [
  {
    etapa: "Las semillas",
    modulos: "Módulos 1 a 3",
    icon: "tetraedro",
    temas: [
      "La desconexión y caminos para la reconexión",
      "La ley de la inexistencia de la calidad de la materia.",
      "¿Cuál es mi propósito de liderazgo? Propósito estratégico, táctico, relacional, emocional?",
    ],
  },
  {
    etapa: "Las raíces",
    modulos: "Módulos 4 a 6",
    icon: "cubo",
    temas: [
      "Mapas de iniciativas dinámicas para fomentar el aprendizaje y el logro.",
      "Fundamentos experienciales para liderar y facilitar.",
      "Umbral ideal de tensión para interacciones de máximo valor.",
    ],
  },
  {
    etapa: "Crecimiento",
    modulos: "Módulo 7",
    icon: "octaedro",
    temas: [
      "Trampas de la empatía que parecen empatía.",
      "Mapa de manejo de errores de liderados y aprendices.",
    ],
  },
  {
    etapa: "Cosecha",
    modulos: "Cierre",
    icon: "dodecaedro",
    temas: [
      "Retroalimentación.",
      "Presentación del territorio donde vas a actuar, el mapa que vas a usar y tu brújula.",
      "Mecanismos para la transformación y disciplina en maestría personal.",
    ],
  },
];

const METODO: { titulo: string; texto: string; icon: OutlineIconName }[] = [
  {
    titulo: "Socios de Aprendizaje (SODA)",
    texto:
      "Durante el programa trabajas con un Socio de Aprendizaje. Al cerrar cada sesión, diseñan y viven juntos un reto para aplicar en sus espacios reales de interacción.",
    icon: "icosaedro",
  },
  {
    titulo: "Experiencia extraordinaria",
    texto:
      "Cada sesión empieza con una dinámica de interacción que sirve de contexto para el contenido. A partir de lo vivido, miramos qué pasó y cómo nos impactó.",
    icon: "tetraedro",
  },
  {
    titulo: "Descubrimientos y confirmaciones",
    texto:
      "Con preguntas orientadoras llegamos a conceptos aplicables que generan valor en tu práctica.",
    icon: "cubo",
  },
];

const DUDAS: { p: string; r: string }[] = [
  {
    p: "¿Cuándo empieza?",
    r: "La próxima cohorte empieza el 15 de enero de 2027. Preinscríbete. El cupo es limitado, por eso abrimos la preinscripción desde ya.",
  },
  {
    p: "¿Cómo son las sesiones?",
    r: "Son siete sesiones grupales sincrónicas. Cada una empieza con una dinámica de interacción y cierra con un reto que vives con tu Socio de Aprendizaje.",
  },
  {
    p: "¿Tengo que pagar todo de una vez?",
    r: "No. Puedes pagar por sesión: si no te sirve, no sigues. Si prefieres el camino completo, el pago completo incluye todos los mapas y una sesión 1:1 de cierre.",
  },
  {
    p: "¿Para quién es?",
    r: "Para quien lidera o facilita grupos y siente que ya tiene técnicas, pero le falta criterio para leer la interacción y decidir qué movimiento hace falta.",
  },
  {
    p: "¿Tengo otra pregunta?",
    r: "Escríbenos y la conversamos antes de que te inscribas.",
  },
];

function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow text-primary">{children}</p>;
}

function TemaMarca() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="mt-1 size-6 shrink-0 text-brand-green"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </svg>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-lg leading-relaxed">
          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rotate-45 bg-current opacity-60" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function ProgramaPage() {
  return (
    <SiteLayout closingBand={false}>
      <main>
        <PageIntro
          eyebrow="Programa"
          eyebrowClass="text-primary"
          title="Interacciones de Máximo Valor"
          lede="Siete sesiones grupales sincrónicas. Exploramos mapas para entender las interacciones, usamos simulaciones para practicar y estrategias de persuasión para actuar."
        />

        <div data-mesh-surface="paper" className={cn(SECCION, "-mt-4")}>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="flex aspect-square w-28 items-center justify-center text-brand-violet md:w-40">
              <CardArt src="cubo" />
            </div>
            <ul className="flex flex-wrap gap-2 md:max-w-xl md:justify-end">
              {DATOS.map((d, i) => (
                <li
                  key={d}
                  className={cn(
                    "rounded-full border-2 px-4 py-2 text-sm font-bold",
                    i === 0
                      ? "border-brand-green bg-brand-mint text-brand-ink"
                      : "border-brand-violet/25 bg-white/70 text-brand-ink",
                  )}
                >
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4 md:gap-6">
            <a href="#preinscripcion" className={CTA_PRIMARIO}>
              Preinscribirme
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
            </a>
            <a
              href="#contenidos"
              className="inline-flex items-center gap-3 rounded-xl border-2 border-brand-violet px-8 py-4 text-sm font-bold tracking-[0.12em] text-brand-violet uppercase transition-transform duration-200 hover:-translate-y-1 md:px-10 md:py-5 md:text-base"
            >
              Ver contenidos
            </a>
            <a href="#dudas" className="text-sm font-bold tracking-[0.14em] uppercase underline underline-offset-4">
              Tengo dudas
            </a>
          </div>
        </div>

        <section
          id="contenidos"
          aria-label="Lo que vas a aprender"
          data-mesh-surface="field"
          className="surface-violet grain relative z-20 mt-16 scroll-mt-24 text-brand-paper md:mt-20"
        >
          <div className={cn(SECCION, "py-16 md:py-24")}>
            <p className="eyebrow text-brand-mint">La ruta</p>
            <h2 className="font-titulo mt-4 max-w-[16ch] text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.05]">
              Lo que vas a aprender
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-paper/90 md:text-xl">
              Conceptos simples, directos y efectivos en cada sesión. Ninguna semilla da fruto si se
              salta la raíz. Por eso vamos en orden: semillas, raíces, crecimiento y cosecha.
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {RUTA.map((r) => (
                <li key={r.etapa} className="flex flex-col rounded-2xl bg-brand-paper p-6 text-brand-ink md:p-8">
                  <div className="flex items-start justify-between">
                    <div className="size-10 text-brand-violet">
                      <OutlineIcon name={r.icon} className="h-full w-full" />
                    </div>
                  </div>
                  <p className="eyebrow mt-5 text-primary">{r.modulos}</p>
                  <h3 className="font-titulo mt-2 text-2xl md:text-3xl">{r.etapa}</h3>
                  <ul className="mt-6 space-y-4">
                    {r.temas.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-lg leading-snug md:text-xl">
                        <TemaMarca />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Promesa */}
        <section aria-label="La promesa" data-mesh-surface="paper" className={cn(SECCION, "mt-24")}>
          <Eyebrow>La promesa</Eyebrow>
          <h2 className={H2}>Liderar no se aprende acumulando técnicas.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            La mayoría de las interacciones no fallan por falta de buena intención. Fallan porque
            nadie se detuvo a ver qué estaba pasando en la conversación, qué valor estaba en juego y
            qué movimiento hacía falta. Este programa te da mapas para verlo, situaciones reales para
            practicarlo y estrategias para actuar.
          </p>
        </section>

        {/* Llegas con / Te vas con */}
        <section
          aria-label="Llegas con y te vas con"
          data-mesh-surface="paper"
          className={cn(SECCION, "mt-16 grid gap-4 md:grid-cols-2")}
        >
          <div className={CARD}>
            <Eyebrow>Llegas con</Eyebrow>
            <h3 className="font-titulo mt-3 text-2xl">Mucho territorio, poco mapa crítico</h3>
            <div className="text-brand-ink">
              <Lista items={LLEGAS} />
            </div>
          </div>
          <div className="grain relative overflow-hidden rounded-2xl bg-brand-violet p-6 text-brand-paper md:p-8">
            <p className="eyebrow text-brand-mint">Te vas con</p>
            <h3 className="font-titulo mt-3 text-2xl">Una brújula estratégica</h3>
            <Lista items={TE_VAS} />
          </div>
        </section>

        {/* Metodología */}
        <section aria-label="Metodología" data-mesh-surface="paper" className={cn(SECCION, "mt-24")}>
          <Eyebrow>Metodología experiencial</Eyebrow>
          <h2 className={H2}>Aquí no se toma nota, se toma parte.</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {METODO.map((m) => (
              <div key={m.titulo} className={CARD}>
                <div className="size-10 text-brand-violet">
                  <OutlineIcon name={m.icon} className="h-full w-full" />
                </div>
                <h3 className="font-titulo mt-5 text-xl">{m.titulo}</h3>
                <p className="mt-3 text-lg leading-relaxed text-brand-ink">{m.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Inversión */}
        <section aria-label="Inversión" data-mesh-surface="paper" className={cn(SECCION, "mt-24")}>
          <Eyebrow>Inversión</Eyebrow>
          <h2 className={H2}>Se paga por sesión. Si no te sirve, no sigues.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className={cn(CARD, "flex flex-col")}>
              <p className="eyebrow text-primary">Pago por sesión</p>
              <p className="font-titulo mt-4 text-5xl">
                USD $35{" "}
                <span className="text-lg font-normal text-muted-foreground">por sesión</span>
              </p>
              <p className="mt-6 text-lg leading-relaxed text-brand-ink">
                Reunión grupal con un reto asignado junto a tu Socio de Aprendizaje. Al finalizar
                cada módulo tienes un camino simple, claro y efectivo.
              </p>
            </div>
            <div className={cn(CARD, "flex flex-col border-brand-green/60 ring-2 ring-brand-green/60")}>
              <p className="eyebrow text-brand-green">Pago completo</p>
              <p className="font-titulo mt-4 text-5xl">
                USD $245{" "}
                <span className="mt-1 block text-lg font-normal text-muted-foreground md:mt-0 md:ml-2 md:inline">
                  pago completo de 7 sesiones
                </span>
              </p>
              <div className="text-brand-ink">
                <Lista
                  items={[
                    "El camino completo.",
                    "Todos los mapas.",
                    "Una sesión de acompañamiento 1:1 para el cierre.",
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Dudas */}
        <section
          id="dudas"
          aria-label="Dudas"
          data-mesh-surface="paper"
          className={cn(SECCION, "mt-24 scroll-mt-24")}
        >
          <Eyebrow>Dudas</Eyebrow>
          <h2 className={H2}>Sin pelos en la lengua.</h2>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {DUDAS.map((d) => (
              <details key={d.p} className={cn(CARD, "group/d p-0 md:p-0")}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-bold md:p-7 [&::-webkit-details-marker]:hidden">
                  {d.p}
                  <span aria-hidden className="text-brand-violet transition-transform duration-200 group-open/d:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-6 text-lg leading-relaxed text-muted-foreground md:px-7 md:pb-7">{d.r}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="preinscripcion"
          aria-label="Preinscripción"
          data-mesh-surface="field"
          className="surface-violet grain relative z-20 mt-24 scroll-mt-24 text-brand-paper"
        >
          <div className={cn(SECCION, "flex justify-center py-16 md:py-24")}>
            <PreinscripcionForm />
          </div>
        </section>

        {/* CTA */}
        <section
          aria-label="Preinscripción"
          data-mesh-surface="field"
          className="grain gradient-estado relative z-20 mt-24 overflow-hidden text-brand-paper"
        >
          <div className="relative z-[32] mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
            <p className="eyebrow text-brand-mint">Desde el 15 de enero de 2027</p>
            <h2 className="font-titulo mt-4 max-w-[18ch] text-[clamp(2rem,7vw,3.6rem)] leading-[1.04]">
              ¿Te sumas a la próxima cohorte?
            </h2>
            <p className="mt-6 max-w-lg text-lg text-brand-paper/85">
              Cupo limitado. Preinscríbete y te contamos los detalles para empezar.
            </p>
            <a href="#preinscripcion" className={cn(CTA_PRIMARIO, "mt-10")}>
              Preinscribirme
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
            </a>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
