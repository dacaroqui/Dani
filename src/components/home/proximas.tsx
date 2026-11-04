import { Link } from "@tanstack/react-router";

/**
 * Segunda sección de la home, justo después del Hero: anuncio de los
 * próximos programas y tests con sus fechas. Lo que aún no tiene fecha
 * confirmada se muestra como «(por definir)».
 */
type Proxima = {
  tipo: string;
  titulo: string;
  fecha: string;
  to: "/interacciones" | "/test-deformado" | "/test-ingles";
  cta: string;
};

const PROXIMAS: Proxima[] = [
  {
    tipo: "Programa",
    titulo: "Interacciones de Máximo Valor",
    fecha: "Desde el 1 de diciembre",
    to: "/interacciones",
    cta: "Ver el programa",
  },
  {
    tipo: "Test",
    titulo: "Test de formación",
    fecha: "(por definir)",
    to: "/test-deformado",
    cta: "Ver el test",
  },
  {
    tipo: "Test",
    titulo: "Test Interacciones de Máximo Valor",
    fecha: "(por definir)",
    to: "/interacciones",
    cta: "Ver más",
  },
  {
    tipo: "Test",
    titulo: "Test de inglés",
    fecha: "(por definir)",
    to: "/test-ingles",
    cta: "Ver el test",
  },
];

export function Proximas() {
  return (
    <section
      id="proximas-interacciones"
      aria-label="Próximas interacciones"
      className="relative z-20 bg-brand-paper text-brand-ink"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <p className="text-[13px] font-bold tracking-[0.28em] text-brand-green uppercase">Agenda</p>
        <h2 className="font-titulo mt-4 text-[clamp(2rem,8vw,3.25rem)] leading-[1.05]">
          Próximas interacciones
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PROXIMAS.map((p, i) => (
            <li key={p.titulo}>
              <Link
                to={p.to}
                className={
                  "flex h-full flex-col rounded-2xl border-2 p-6 outline-none focus-visible:ring-2 focus-visible:ring-brand-green md:p-7 " +
                  (i === 0
                    ? "border-brand-violet bg-brand-violet text-brand-paper"
                    : "border-brand-violet/25 bg-white/60 text-brand-ink")
                }
              >
                <span
                  className={
                    "text-xs font-bold tracking-[0.2em] uppercase " +
                    (i === 0 ? "text-brand-mint" : "text-brand-green")
                  }
                >
                  {p.tipo}
                </span>
                <span className="font-titulo mt-3 text-xl leading-snug md:text-2xl">
                  {p.titulo}
                </span>
                <span className="mt-auto pt-8 text-base font-semibold">{p.fecha}</span>
                <span
                  className={
                    "mt-2 text-sm font-bold tracking-[0.14em] uppercase underline-offset-4 " +
                    (i === 0 ? "text-brand-paper/90" : "text-brand-violet")
                  }
                >
                  {p.cta} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
