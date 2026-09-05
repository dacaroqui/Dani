import { Link } from "@tanstack/react-router";
import { site } from "@/content";

const vias = [
  { label: "Escribir a Dani", value: "hola@danijimenez.com", href: "mailto:hola@danijimenez.com" },
  { label: "Agenda una conversación", value: "Ver disponibilidad · 30 min", href: "/contacto" },
  { label: "LinkedIn", value: "/in/danijimenez", href: "https://www.linkedin.com" },
] as const;

export function Footer() {
  return (
    <footer id="contacto-pie" className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <p className="eyebrow">Contacto</p>
        <h2 className="font-display mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">
          Si algo de todo esto te incomodó un poco, probablemente sea buena señal.
        </h2>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {vias.map((v) =>
            v.href === "/contacto" ? (
              <Link
                key={v.label}
                to="/contacto"
                className="group rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors duration-500 hover:border-primary hover:bg-primary/10"
              >
                <p className="eyebrow">{v.label}</p>
                <p className="mt-4 text-lg transition-colors duration-300 group-hover:text-primary md:text-xl">
                  {v.value}
                </p>
              </Link>
            ) : (
              <a
                key={v.label}
                href={v.href}
                className="group rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors duration-500 hover:border-primary hover:bg-primary/10"
              >
                <p className="eyebrow">{v.label}</p>
                <p className="mt-4 text-lg transition-colors duration-300 group-hover:text-primary md:text-xl">
                  {v.value}
                </p>
              </a>
            ),
          )}
        </div>
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 md:flex-row md:items-center">
          <p className="text-xs tracking-[0.22em] uppercase">{site.name}</p>
          <p className="text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            Facilitación con criterio · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
