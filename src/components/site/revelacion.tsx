import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { site, tools } from "@/content";

export function Revelacion() {
  const { ref, visible } = useReveal<HTMLElement>(0.12);
  const [open, setOpen] = useState(tools[0]?.id ?? "");
  const current = tools.find((t) => t.id === open) ?? tools[0];

  return (
    <section id="revelacion" ref={ref} className="border-t border-border">
      <div className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" data-visible={visible}>
        <p className="eyebrow">07 — Revelación</p>
        <p className="mt-4 text-sm tracking-[0.2em] text-primary uppercase">{site.axis.join(" → ")}</p>
        <h2 className="font-display mt-4 text-5xl md:text-7xl">Criterio</h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          En un escenario se necesita una herramienta — no un catálogo. Estas siete. Ni una más.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ul className="divide-y divide-border border-y border-border">
            {tools.map((t) => {
              const on = t.id === open;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => setOpen(t.id)}
                    aria-pressed={on}
                    className={`flex w-full items-center justify-between py-4 text-left text-lg transition-colors ${
                      on ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.name}
                    <span aria-hidden>{on ? "·" : ""}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {current ? (
            <article className="border border-border p-8 md:p-10">
              <h3 className="font-display text-3xl md:text-4xl">{current.name}</h3>
              <dl className="mt-8 space-y-6">
                <div>
                  <dt className="eyebrow">Qué</dt>
                  <dd className="mt-2 text-base">{current.what}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Para qué</dt>
                  <dd className="mt-2 text-base">{current.forWhat}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Cuándo</dt>
                  <dd className="mt-2 text-base">{current.when}</dd>
                </div>
              </dl>
            </article>
          ) : null}
        </div>

        <Link
          to="/herramientas"
          className="hover-shift mt-10 inline-flex text-sm tracking-[0.16em] uppercase text-muted-foreground hover:text-primary"
        >
          Ver herramientas →
        </Link>
      </div>
    </section>
  );
}
