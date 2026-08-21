import { useMemo, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";

const DIAS = ["lun", "mar", "mié", "jue", "vie"];
const HORAS = ["09:00", "10:30", "12:00", "15:00", "16:30"];

/** Mock estático de la agenda (más adelante se conecta al calendario real). */
const OCUPADO: Record<string, string> = {
  "0-09:00": "Sesión de equipo",
  "0-12:00": "Programa Criterio",
  "1-10:30": "Mentoría",
  "1-15:00": "Programa Criterio",
  "2-09:00": "Taller in-company",
  "2-10:30": "Taller in-company",
  "3-16:30": "Supervisión",
  "4-12:00": "Bloque de escritura",
  "4-15:00": "Cierre de semana",
};

function useSemana() {
  return useMemo(() => {
    const hoy = new Date();
    const lunes = new Date(hoy);
    const delta = (8 - lunes.getDay()) % 7 || 7;
    lunes.setDate(lunes.getDate() + delta);
    return DIAS.map((d, i) => {
      const f = new Date(lunes);
      f.setDate(lunes.getDate() + i);
      return { dia: d, num: String(f.getDate()).padStart(2, "0") };
    });
  }, []);
}

export function Agenda() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.15);
  const [abierta, setAbierta] = useState(false);
  const [sel, setSel] = useState<string | null>(null);

  return (
    <section id="agenda" ref={ref} className="border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="eyebrow">07 — Agenda</p>

        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_0.9fr] md:items-end">
          <h2 className="font-display max-w-2xl text-4xl leading-tight md:text-6xl">
            Una conversación de 30 minutos, sin guion y sin venta.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            No es una llamada comercial: es una lectura conjunta de dónde estás como facilitador y
            qué te está costando sostener. Elige un espacio libre en la semana de Dani.
          </p>
        </div>

        {!abierta ? (
          <button
            onClick={() => setAbierta(true)}
            className="group mt-12 inline-flex items-center gap-4 border border-border px-8 py-5 text-xs tracking-[0.22em] uppercase transition-colors duration-500 hover:border-primary hover:text-primary"
          >
            Ver agenda de Dani
            <span className="transition-transform duration-500 group-hover:translate-x-2">↓</span>
          </button>
        ) : (
          <Calendario sel={sel} setSel={setSel} visible={visible} />
        )}
      </div>
    </section>
  );
}

function Calendario({
  sel,
  setSel,
  visible,
}: {
  sel: string | null;
  setSel: (v: string | null) => void;
  visible: boolean;
}) {
  const semana = useSemana();

  return (
    <div className="reveal mt-12" data-visible={visible || true}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
          Próxima semana · zona horaria Bogotá (UTC−5)
        </p>
        <div className="flex items-center gap-6 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 bg-graphite-soft" /> ocupado
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 border border-primary" /> disponible
          </span>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <div className="grid min-w-[720px] grid-cols-5 gap-px bg-border">
          {semana.map((d, i) => (
            <div key={d.dia} className="bg-background">
              <div className="border-b border-border px-4 py-4">
                <p className="text-[11px] tracking-[0.24em] uppercase text-muted-foreground">
                  {d.dia}
                </p>
                <p className="font-display mt-1 text-3xl leading-none">{d.num}</p>
              </div>

              <div className="flex flex-col gap-px bg-border">
                {HORAS.map((h) => {
                  const key = `${i}-${h}`;
                  const ocupado = OCUPADO[key];
                  const activo = sel === key;
                  if (ocupado) {
                    return (
                      <div key={key} className="bg-graphite px-4 py-5">
                        <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground/60">
                          {h}
                        </p>
                        <p className="mt-1 truncate text-xs text-muted-foreground/50">{ocupado}</p>
                      </div>
                    );
                  }
                  return (
                    <button
                      key={key}
                      onClick={() => setSel(activo ? null : key)}
                      className={`bg-background px-4 py-5 text-left transition-colors duration-300 ${
                        activo ? "bg-primary text-primary-foreground" : "hover:bg-graphite"
                      }`}
                    >
                      <p
                        className={`text-[11px] tracking-[0.18em] uppercase ${
                          activo ? "text-primary-foreground" : "text-foreground"
                        }`}
                      >
                        {h}
                      </p>
                      <p
                        className={`mt-1 text-xs ${
                          activo ? "text-primary-foreground/80" : "text-muted-foreground"
                        }`}
                      >
                        {activo ? "seleccionado" : "30 min libres"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {sel
            ? `Espacio elegido: ${semana[Number(sel.split("-")[0])]?.dia} ${
                semana[Number(sel.split("-")[0])]?.num
              } · ${sel.split("-")[1]}`
            : "Elige un espacio disponible para continuar."}
        </p>
        <a
          href={
            sel
              ? `mailto:hola@danijimenez.com?subject=${encodeURIComponent(
                  "Conversación 30 min",
                )}&body=${encodeURIComponent(`Quisiera confirmar el espacio del ${sel}.`)}`
              : undefined
          }
          aria-disabled={!sel}
          className={`inline-flex items-center gap-4 px-8 py-5 text-xs tracking-[0.22em] uppercase transition-all duration-500 ${
            sel
              ? "bg-primary text-primary-foreground hover:-translate-y-1"
              : "pointer-events-none border border-border text-muted-foreground/50"
          }`}
        >
          Confirmar conversación <span>→</span>
        </a>
      </div>
    </div>
  );
}
